"""Run the questionnaire locally. Only the blank form and web assets are served."""

import argparse
import json
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css"),
    "/app.js": ("app.js", "text/javascript"),
    "/icons.svg": ("icons.svg", "image/svg+xml"),
    "/mark.svg": ("mark.svg", "image/svg+xml"),
    "/dm-sans.woff2": ("dm-sans.woff2", "font/woff2"),
    "/OFL.txt": ("OFL.txt", "text/plain"),
}


def questionnaire():
    source = (ROOT / "docs/18-customer-discovery-questionnaire.md").read_text(encoding="utf-8")
    sections = []
    for section in source.split("**Next step:**")[0].split("\n## ")[1:]:
        _, *parts = re.split(r"\n\*\*(\d+)\. (.*?)\*\*\n", section)
        questions = []
        for number, label, body in zip(*[iter(parts)] * 3, strict=True):
            choices = re.findall(r"^- \[ \] (.+)$", body, re.M)
            hint = "" if choices else body.split("Answer:")[0].strip()
            questions.append(dict(id=int(number), label=label, hint=hint, choices=choices))
        sections.append(questions)
    if [q["id"] for group in sections for q in group] != list(range(1, 25)):
        raise ValueError("Expected questions 01-24 in guide 18")
    return json.dumps({
        "sections": sections,
        "soul": (ROOT / "SOUL.md").read_text(encoding="utf-8").strip(),
    }).encode()


class Site(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/questionnaire.json":
            content, mime = questionnaire(), "application/json"
        elif self.path in ASSETS:
            name, mime = ASSETS[self.path]
            content = (HERE / name).read_bytes()
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'")
        self.end_headers()
        self.wfile.write(content)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4173)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Site) as server:
        print(f"AI discovery: http://127.0.0.1:{server.server_port}", flush=True)
        server.serve_forever()
