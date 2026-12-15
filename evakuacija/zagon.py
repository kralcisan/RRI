"""Lokalni statični strežnik za predstavitev brez internetne povezave."""
import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser

os.chdir(Path(__file__).resolve().parent)
SimpleHTTPRequestHandler.extensions_map.update({".js": "text/javascript", ".svg": "image/svg+xml"})
try:
    server = ThreadingHTTPServer(("127.0.0.1", 8176), SimpleHTTPRequestHandler)
except OSError:
    server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print("Igra", url, "\nTesti", url + "tests/check.html", "\nZa konec pritisni Ctrl+C.", flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
