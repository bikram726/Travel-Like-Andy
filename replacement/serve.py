"""Serve an isolated loopback review. Never load credentials or log form bodies."""
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from tempfile import TemporaryDirectory
from pathlib import Path
from urllib.parse import urlsplit
from build import build


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        route = urlsplit(self.path).path.rstrip("/")
        if route in ("/home", "/leisure"):
            self.send_response(302)
            self.send_header("Location", "/" if route == "/home" else "/bespoke/")
            self.end_headers()
        else:
            super().do_GET()

    def do_POST(self):
        if self.path != "/api/inquiry":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 65536:
                self.send_error(413)
                return
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict) or not str(data.get("name", "")).strip() or "@" not in str(data.get("email", "")):
                self.send_error(400)
                return
        except ValueError:
            self.send_error(400)
            return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(b'{"success":true}')


if __name__ == "__main__":
    with TemporaryDirectory() as tmp:
        root = Path(tmp) / "review"
        build(root)
        with ThreadingHTTPServer(("127.0.0.1", 8091), partial(Handler, directory=root)) as server:
            server.serve_forever()
