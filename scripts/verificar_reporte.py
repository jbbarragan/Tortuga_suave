from pathlib import Path
import json, re
from urllib.parse import unquote
root = Path(__file__).resolve().parents[1]
pages = json.loads((root/'content/index.json').read_text())
slugs = {p['slug'] for p in pages}
assert len(slugs) == len(pages), 'Slugs duplicados'
for page in pages:
    text = (root/'content'/page['file']).read_text()
    links = re.findall(r'(?:src|href)=["\']([^"\']+)', text) + re.findall(r'\]\(([^)]+)\)', text)
    for link in links:
        if link.startswith('#/'):
            assert link[2:].split('#')[0] in slugs, link
        elif not link.startswith(('http:', 'https:', '#', 'data:', 'mailto:')):
            assert (root/unquote(link.split('#')[0])).is_file(), f"Enlace ausente: {link} ({page['file']})"
print(f'OK: {len(pages)} secciones y enlaces locales válidos')

# Comprobar recursos de la página y fuentes locales, también en subcarpetas.
from html.parser import HTMLParser
import xml.etree.ElementTree as ET
class Resources(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ('src', 'href') and value and not value.startswith(('http:', 'https:', '#', 'data:', 'mailto:')):
                assert (self.base / unquote(value.split('#')[0])).is_file(), value
for path in [root/'index.html', root/'simulacion_aletas.html']:
    parser = Resources(); parser.base = path.parent
    parser.feed(path.read_text())
for path in (root/'assets/css').glob('*.css'):
    for ref in re.findall(r'url\([\"\']?([^\)\"\']+)', path.read_text()):
        if not ref.startswith(('data:', 'http:', 'https:')):
            assert (path.parent/ref).is_file(), ref
for path in (root/'docs').glob('*.svg'):
    ET.parse(path)
firmware=(root/'Aletas_ESP32S3/Aletas_ESP32S3.ino').read_text().strip()
assert firmware in (root/'content/06-control-neumatico.md').read_text(), 'Código documentado distinto al descargable'
print('OK: recursos, fuentes, SVG y programa documentado coinciden')
