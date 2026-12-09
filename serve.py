"""Local preview server: serves this folder without browser caching, so edits show up on reload."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class NoCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    print("Innovatiekaart: http://localhost:5173")
    ThreadingHTTPServer(("", 5173), NoCache).serve_forever()
