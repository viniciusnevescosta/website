"""Regenerate the tracked downloads after building the site with Zola."""
import functools
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading

root = Path(__file__).resolve().parents[1]
chrome = (os.environ.get("CHROME_BIN") or shutil.which("google-chrome")
          or shutil.which("chromium") or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
target = root / "static/downloads"
target.mkdir(parents=True, exist_ok=True)
handler = functools.partial(SimpleHTTPRequestHandler, directory=root / "public")
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    for lang in ("pt", "en"):
        with tempfile.TemporaryDirectory() as profile:
            output = Path(profile) / "cv.pdf"
            subprocess.run([
                chrome, "--headless", "--disable-gpu", "--no-first-run",
                "--no-pdf-header-footer", f"--user-data-dir={profile}",
                f"--print-to-pdf={output}", f"http://127.0.0.1:{server.server_port}/{lang}/",
            ], check=True)
            shutil.copyfile(output, target / f"vinicius-neves-costa-{lang}.pdf")
    server.shutdown()
