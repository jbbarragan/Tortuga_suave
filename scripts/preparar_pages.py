"""Copia el reporte y sus descargas a _site, sin metadatos de Git ni builds previos."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
target = root / '_site'
if target.exists():
    shutil.rmtree(target)
target.mkdir()
excluded = {'.git', '.github', '.devcontainer', '_site', '__pycache__', 'node_modules', '.venv'}
for source in root.iterdir():
    if source.name in excluded or source.is_symlink():
        continue
    if source.is_dir():
        shutil.copytree(source, target / source.name,
                        ignore=shutil.ignore_patterns('__pycache__', '*.pyc'))
    elif source.is_file():
        shutil.copy2(source, target / source.name)
assert (target / 'index.html').is_file(), 'Falta index.html en la raiz del repositorio'
assert (target / 'content/index.json').is_file(), 'Falta content/index.json'
print(f'Sitio listo: {sum(p.is_file() for p in target.rglob("*"))} archivos')
