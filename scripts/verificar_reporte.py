from pathlib import Path
import json, re
from urllib.parse import unquote
root = Path(__file__).resolve().parents[1]
pages = json.loads((root/'content/index.json').read_text())
slugs = {p['slug'] for p in pages}
assert len(slugs) == len(pages), 'Slugs duplicados'
criteria = json.loads((root/'content/rubrica.json').read_text())
assert [x['id'] for x in criteria] == list(range(1,32))
assert sum(x['puntos'] for x in criteria) == 100
for x in criteria:
    assert x['seccion'] in slugs
    assert x['estado'] in ['Documentado','Parcial','Pendiente']
for page in pages:
    text = (root/'content'/page['file']).read_text()
    links = re.findall(r'(?:src|href)=["\']([^"\']+)', text) + re.findall(r'\]\(([^)]+)\)', text)
    for link in links:
        if link.startswith('#/'):
            assert link[2:].split('#')[0] in slugs, link
        elif not link.startswith(('http:', 'https:', '#', 'data:', 'mailto:')):
            assert (root/unquote(link.split('#')[0])).is_file(), f"Enlace ausente: {link} ({page['file']})"
print(f'OK: {len(pages)} secciones, 31 criterios, 100 puntos posibles y enlaces locales válidos')
