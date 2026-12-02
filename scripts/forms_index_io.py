"""Shared reader/writer for the full forms index (data/forms-index.json.gz).

The full index (~56 MB raw) is kept out of the deployed site. Readers fall back
to the legacy plain docs/forms-index.json if it still exists.
"""
from __future__ import annotations

import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX_GZ = ROOT / "data" / "forms-index.json.gz"
LEGACY_INDEX = ROOT / "docs" / "forms-index.json"


def index_path(root: Path = ROOT) -> Path | None:
    gz = root / "data" / "forms-index.json.gz"
    if gz.exists():
        return gz
    legacy = root / "docs" / "forms-index.json"
    return legacy if legacy.exists() else None


def load_index(root: Path = ROOT) -> dict:
    path = index_path(root)
    if path is None:
        raise FileNotFoundError("forms index not found (data/forms-index.json.gz)")
    if path.suffix == ".gz":
        with gzip.open(path, "rt", encoding="utf-8") as handle:
            return json.load(handle)
    return json.loads(path.read_text(encoding="utf-8"))


def write_index(data: dict, root: Path = ROOT) -> Path:
    """Write the index as deterministic gzip (mtime=0, no filename)."""
    path = root / "data" / "forms-index.json.gz"
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(data, ensure_ascii=True, separators=(",", ":")).encode("utf-8")
    with open(path, "wb") as raw:
        with gzip.GzipFile(filename="", mode="wb", fileobj=raw, compresslevel=9, mtime=0) as gz:
            gz.write(payload)
    return path
