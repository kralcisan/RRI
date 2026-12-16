"""Lokalni statični strežnik; --lan omogoči telefon v zaupanja vrednem Wi-Fi."""
import argparse
import os
import socket
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--lan", action="store_true", help="Dovoli dostop iz lokalnega omrežja.")
args = parser.parse_args()
os.chdir(Path(__file__).resolve().parent)
SimpleHTTPRequestHandler.extensions_map.update({".js": "text/javascript", ".svg": "image/svg+xml"})
class GameHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # Nov, unikaten URL za celoten graf relativnih skript in sredstev.
        if path.startswith("/mobile5/"):
            path = "/" + path[len("/mobile5/"):]
        return super().translate_path(path)

    def end_headers(self):
        # Ob ponovnem odprtju ne uporabi zastarelih skript in sloga.
        if self.path.split("?", 1)[0].endswith((".js", ".css", ".html", "/")):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

host = "0.0.0.0" if args.lan else "127.0.0.1"
try:
    server = ThreadingHTTPServer((host, 8176), GameHandler)
except OSError:
    server = ThreadingHTTPServer((host, 0), GameHandler)
with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print("Igra", url, "\nTesti", url + "tests/check.html", "\nZa konec pritisni Ctrl+C.", flush=True)
    if args.lan:
        ips = set()
        try:
            ips.update(socket.gethostbyname_ex(socket.gethostname())[2])
        except OSError:
            pass
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as route:
                route.connect(("192.0.2.1", 9))
                ips.add(route.getsockname()[0])
        except OSError:
            pass
        for ip in sorted(ips):
            if not ip.startswith("127.") and ip != "0.0.0.0":
                print(f"Telefon (isto omrežje): http://{ip}:{server.server_port}/mobile5/", flush=True)
        print("Če naslov ne deluje, preveri IPv4 z ipconfig in požarni zid za zasebna omrežja. Ne odpiraj vrat usmerjevalnika.", flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
