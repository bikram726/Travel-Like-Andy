"""Copy only explicitly selected, reviewed Squarespace sources into a fresh directory."""
import argparse
import re
from pathlib import Path

PAGES = Path(__file__).resolve().parents[1] / "pages"
ROUTES = {
    "home": "", "groups": "corporate",
    **{name: name for name in (
        "about", "bespoke", "access-and-care", "collections", "contact",
        "journal", "privacy-policy", "advisor-resources", "stay-edit-destinations",
        "stay-edit-eastin-tan", "destinations", "travel-book",
    )},
}
SHARED = ("header-injection", "footer-content", "global-custom-css", "lock-screen")
SOURCES = {name: PAGES / (name + (".css" if name == "global-custom-css" else ".html"))
           for name in (*ROUTES, *SHARED)}


def read_block(name):
    path = SOURCES[name]
    if path.is_symlink() or path.resolve().parent != PAGES:
        raise ValueError(f"Invalid block path for {name}")
    source = path.read_text(encoding="utf-8")
    public_report = "https://static.virtuoso.com/division-marketing/PR/2027%20Luxe%20Report/2027%20Luxe%20Report%20Global%20Release_FINAL.pdf"
    if re.search(r'advisor-portal|/downloads/|\.pdf\b|WEB3FORMS_PUBLIC_KEY\s*=\s*"[^"]+"', source.replace(public_report, ''), re.I):
        raise ValueError(f"Restricted reference or configured routing in {name}")
    return source


def export_squarespace_pages(output, names):
    blocks = {SOURCES[name].name: read_block(name) for name in names}
    output = output.resolve()
    if output.is_relative_to(PAGES):
        raise ValueError("Keep reviews outside pages/")
    output.mkdir(parents=True, exist_ok=False)
    for filename, source in blocks.items():
        (output / filename).write_text(source, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("names", choices=tuple(SOURCES), nargs="+")
    args = parser.parse_args()
    export_squarespace_pages(args.output, args.names)
