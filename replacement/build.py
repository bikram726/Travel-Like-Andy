"""Build a local-only review, including unpublished drafts, from canonical blocks."""
from pathlib import Path
import argparse
from export_squarespace import ROUTES, read_block


def build(output):
    blocks = {route: read_block(name) for name, route in ROUTES.items()}
    css = read_block("global-custom-css")
    footer = read_block("footer-content")
    output.mkdir(parents=True, exist_ok=False)
    for route, block in blocks.items():
        folder = output / route
        folder.mkdir(exist_ok=True)
        block = block.replace('"/s/tla-cinematic-', '"https://www.travellikeandy.com/s/tla-cinematic-')
        source = f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{route.title() or 'Home'} | Travel Like Andy</title>
<style>{css}
body{{margin:0}}main,footer{{width:88%;margin:auto}}</style>
<body id="siteWrapper"><main>{block}</main><footer>{footer}</footer></html>"""
        (folder / "index.html").write_text(source, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    build(parser.parse_args().output)
