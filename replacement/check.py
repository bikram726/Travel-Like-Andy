"""Run with python replacement/check.py. No credentials, network or editor access."""
from pathlib import Path
import json
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit, unquote
from bs4 import BeautifulSoup
from build import build
from export_squarespace import ROUTES, SOURCES, export_squarespace_pages, read_block


def check():
    originals = {p: p.read_bytes() for p in SOURCES.values()}
    with TemporaryDirectory() as tmp:
        root = Path(tmp)
        for name in ("first", "second"):
            build(root / name)
            export_squarespace_pages(root / (name + "-blocks"), SOURCES)
        for base in ("first", "first-blocks"):
            for f in (root / base).rglob("*"):
                if f.is_file():
                    assert f.read_bytes() == (root / base.replace("first", "second") / f.relative_to(root / base)).read_bytes()
        assert all(p.read_bytes() == data for p, data in originals.items())
        assert not (root / "first/advisor-portal").exists()
        assert (root / "first/journal/index.html").is_file()
    docs = {route: BeautifulSoup(read_block(name), "html.parser") for name, route in ROUTES.items()}
    for name in ("footer-content", "header-injection", "lock-screen"):
        docs[name] = BeautifulSoup(read_block(name), "html.parser")
    for route, doc in docs.items():
        if route in ROUTES.values():
            assert len(doc.select("h1")) == 1, route
        ids = [e["id"] for e in doc.select("[id]")]
        assert len(ids) == len(set(ids)), route
        for a in doc.select("a[href]"):
            link = urlsplit(a["href"])
            if link.netloc or link.scheme or link.path.startswith("/s/"):
                continue
            dest = link.path.strip("/") if link.path else route
            assert dest in ROUTES.values(), (route, a["href"])
            assert not link.fragment or docs[dest].find(id=unquote(link.fragment)), (route, a["href"])
        assert not doc.select('img:not([alt]), img:not([src]), img[src=""]'), route
        for form in doc.select("form"):
            assert form.get("method", "").lower() == "post", route
        for script in doc.select("script"):
            if script.get("type") == "application/ld+json":
                json.loads(script.text)
            else:
                subprocess.run(["node", "--check"], input=script.text.encode(), check=True)
    assert docs[""].select_one('video[preload="none"]:not([src])')
    assert len(docs[""].select('a[href="/contact"]')) == 3
    assert docs["collections"].select_one("#fq")
    assert docs["corporate"].select_one("#withai")
    assert not docs["collections"].select("form")
    for route in ("contact", "corporate", "advisor-resources"):
        assert len(docs[route].select("form")) == 1
        handler = Path(__file__).with_name("inquiry.js").read_text(encoding="utf-8").strip()
        assert any(handler in s.text for s in docs[route].select("script")), route
    print("Verified", len(ROUTES), "pages and shared blocks")


if __name__ == "__main__":
    check()
