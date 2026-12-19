"""Preview both homepage languages on this computer, without publishing changes."""
import errno
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
HOST, PORT = '127.0.0.1', 4173


class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        parts = unquote(urlsplit(self.path).path).split('/')
        path = Path(self.translate_path(self.path)).resolve()
        if not path.is_relative_to(ROOT) or any(part.startswith('.') for part in parts):
            return self.send_error(404)
        if path.is_relative_to(ROOT / 'scripts'):
            return self.send_error(404)
        return super().send_head()

    def list_directory(self, path):
        return self.send_error(404)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


if __name__ == '__main__':
    if not (ROOT / 'index.html').is_file():
        raise SystemExit(f'找不到主页目录 {ROOT}')
    try:
        server = ThreadingHTTPServer((HOST, PORT), Preview)
    except OSError as error:
        if error.errno == errno.EADDRINUSE:
            raise SystemExit(f'端口 {PORT} 已被占用。请检查预览是否已启动 http://{HOST}:{PORT}/')
        raise
    with server:
        print(f'英文 http://{HOST}:{PORT}/   中文 http://{HOST}:{PORT}/zh/', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
