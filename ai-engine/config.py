"""Centralized configuration for the Askncertify NCERT RAG microservice."""

from __future__ import annotations

import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


def _resolve_confined_dir(raw_path: str, default_subdir: str) -> Path:
    """Resolve a path relative to ai-engine/ when not absolute."""
    candidate = Path(raw_path) if raw_path else BASE_DIR / default_subdir
    if not candidate.is_absolute():
        candidate = BASE_DIR / candidate
    return candidate.resolve()


CHROMA_PERSIST_DIR: Path = _resolve_confined_dir(
    os.getenv("CHROMA_PERSIST_DIR", "./chroma_db"), "chroma_db"
)
PDF_DIR: Path = _resolve_confined_dir(
    os.getenv("PDF_DIR", "./data/pdfs"), "data/pdfs"
)
CHROMA_COLLECTION: str = os.getenv("CHROMA_COLLECTION", "ncert_verbatim_chunks")
EMBEDDING_MODEL: str = os.getenv(
    "EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2"
)

CHUNK_SIZE: int = max(250, min(int(os.getenv("CHUNK_SIZE", "900")), 3000))
CHUNK_OVERLAP: int = max(0, min(int(os.getenv("CHUNK_OVERLAP", "150")), CHUNK_SIZE // 2))
MAX_UPLOAD_BYTES: int = max(1, min(int(os.getenv("MAX_UPLOAD_MB", "50")), 200)) * 1024 * 1024

RAG_API_KEY: str = os.getenv("RAG_API_KEY", "").strip()

ALLOWED_ORIGINS: list[str] = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]

# Ensure runtime directories exist
CHROMA_PERSIST_DIR.mkdir(parents=True, exist_ok=True)
PDF_DIR.mkdir(parents=True, exist_ok=True)
