from pathlib import Path
import hashlib, csv
root = Path(__file__).resolve().parents[1]
target = root / 'docs/manifiesto_archivos.csv'
with target.open('w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['archivo', 'bytes', 'sha256'])
    for p in sorted(root.rglob('*')):
        if p.is_file() and p != target and '__pycache__' not in p.parts and '.git' not in p.parts and '_site' not in p.parts:
            w.writerow([p.relative_to(root).as_posix(), p.stat().st_size, hashlib.sha256(p.read_bytes()).hexdigest()])
print('Manifiesto actualizado')
