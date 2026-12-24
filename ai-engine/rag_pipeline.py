"""ChromaDB vector store & paragraph-aware NCERT PDF ingestion pipeline."""

from __future__ import annotations

import os
import re
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Any

import chromadb
from chromadb.utils import embedding_functions
import fitz  # PyMuPDF

from config import (
    CHROMA_COLLECTION,
    CHROMA_PERSIST_DIR,
    CHUNK_OVERLAP,
    CHUNK_SIZE,
    EMBEDDING_MODEL,
    PDF_DIR,
)

SAFE_FILENAME_RE = re.compile(r"[^a-zA-Z0-9._-]")
PDF_MAGIC_BYTES = b"%PDF-"


def sanitize_pdf_filename(filename: str) -> str:
    """Return a safe basename ending in .pdf to prevent path traversal."""
    base = Path(filename or "").name.strip()
    cleaned = SAFE_FILENAME_RE.sub("_", base).strip("._")
    if not cleaned:
        raise ValueError("Invalid PDF filename.")
    if not cleaned.lower().endswith(".pdf"):
        cleaned = f"{cleaned}.pdf"
    return cleaned


def resolve_pdf_path(filename: str) -> Path:
    """Resolve a PDF filename strictly inside PDF_DIR."""
    safe_name = sanitize_pdf_filename(filename)
    resolved = (PDF_DIR / safe_name).resolve()
    pdf_root = PDF_DIR.resolve()
    if not str(resolved).startswith(str(pdf_root) + os.sep):
        raise ValueError("Resolved file path escapes the PDF directory.")
    return resolved


def validate_pdf_bytes(data: bytes) -> None:
    """Ensure uploaded bytes represent a genuine PDF file."""
    if not data or len(data) < len(PDF_MAGIC_BYTES):
        raise ValueError("Uploaded file is empty or too small to be a PDF.")
    if not data[:1024].lstrip().startswith(PDF_MAGIC_BYTES):
        raise ValueError("Uploaded file is not a valid PDF (missing %PDF- header).")


def _normalize_paragraph(text: str) -> str:
    """Clean PDF extraction artifacts while preserving verbatim wording."""
    # Rejoin hyphenated line breaks inside words
    text = re.sub(r"(\w)-\s*\n\s*(\w)", r"\1\2", text)
    # Collapse single line breaks and excess spaces within a paragraph
    text = re.sub(r"\s+", " ", text).strip()
    return text


def _is_boilerplate_line(text: str) -> bool:
    """Skip bare page numbers and tiny PDF running headers/footers."""
    stripped = text.strip()
    if len(stripped) < 25:
        return True
    if re.fullmatch(r"[\d\s\-–—|/]+", stripped):
        return True
    return False


def _split_long_paragraph(text: str, max_chars: int, overlap: int) -> list[str]:
    """Split an oversized paragraph on sentence boundaries with overlap."""
    sentences = re.split(r"(?<=[.!?])\s+", text)
    chunks: list[str] = []
    current = ""

    for sentence in sentences:
        if len(current) + len(sentence) + 1 <= max_chars:
            current = f"{current} {sentence}".strip()
        else:
            if current:
                chunks.append(current)
            if len(sentence) > max_chars:
                # Hard window split for unusually long unbroken text
                step = max(1, max_chars - overlap)
                for start in range(0, len(sentence), step):
                    piece = sentence[start : start + max_chars].strip()
                    if piece:
                        chunks.append(piece)
                current = ""
            else:
                tail = current[-overlap:].strip() if overlap > 0 and current else ""
                current = f"{tail} {sentence}".strip() if tail else sentence

    if current:
        chunks.append(current)
    return chunks


def extract_page_chunks(
    pdf_path: Path,
    chunk_size: int = CHUNK_SIZE,
    chunk_overlap: int = CHUNK_OVERLAP,
) -> list[dict[str, Any]]:
    """Extract paragraph-aware verbatim chunks with exact 1-indexed page numbers."""
    doc = fitz.open(str(pdf_path))
    extracted_chunks: list[dict[str, Any]] = []

    try:
        for page_index in range(len(doc)):
            page = doc[page_index]
            page_number = page_index + 1
            blocks = page.get_text("blocks")
            # Sort blocks top-to-bottom, left-to-right for reading order
            blocks = sorted(blocks, key=lambda b: (round(b[1], 1), round(b[0], 1)))

            paragraphs: list[str] = []
            for block in blocks:
                # block[6] == 0 indicates text block (skip images)
                if len(block) >= 7 and block[6] != 0:
                    continue
                cleaned = _normalize_paragraph(str(block[4]))
                if not _is_boilerplate_line(cleaned):
                    paragraphs.append(cleaned)

            if not paragraphs:
                continue

            current_parts: list[str] = []
            current_len = 0
            page_chunk_idx = 0

            def flush() -> None:
                nonlocal page_chunk_idx, current_parts, current_len
                if not current_parts:
                    return
                text = "\n\n".join(current_parts).strip()
                if len(text) >= 30:
                    extracted_chunks.append(
                        {
                            "text": text,
                            "page": page_number,
                            "chunk_index": page_chunk_idx,
                        }
                    )
                    page_chunk_idx += 1
                current_parts = []
                current_len = 0

            for para in paragraphs:
                if len(para) > chunk_size:
                    flush()
                    for piece in _split_long_paragraph(para, chunk_size, chunk_overlap):
                        extracted_chunks.append(
                            {
                                "text": piece,
                                "page": page_number,
                                "chunk_index": page_chunk_idx,
                            }
                        )
                        page_chunk_idx += 1
                    continue

                if current_len + len(para) + 2 > chunk_size and current_parts:
                    overlap_para = (
                        current_parts[-1]
                        if chunk_overlap > 0 and len(current_parts[-1]) <= chunk_overlap * 2
                        else ""
                    )
                    flush()
                    if overlap_para:
                        current_parts.append(overlap_para)
                        current_len = len(overlap_para)

                current_parts.append(para)
                current_len += len(para) + 2

            flush()
    finally:
        doc.close()

    return extracted_chunks


@dataclass
class RetrievedChunk:
    text: str
    source_file: str
    page: int
    grade: str
    subject: str
    chapter: str
    score: float
    chunk_id: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def _build_embedding_function() -> Any:
    """Prefer local SentenceTransformer embeddings; fall back to Chroma default."""
    try:
        return embedding_functions.SentenceTransformerEmbeddingFunction(
            model_name=EMBEDDING_MODEL
        )
    except Exception as exc:
        print(
            f"[RAG] Could not load SentenceTransformer '{EMBEDDING_MODEL}' ({exc}). "
            "Falling back to ChromaDB DefaultEmbeddingFunction."
        )
        return embedding_functions.DefaultEmbeddingFunction()


class NCERTVectorStore:
    """Manages persistent ChromaDB storage for verbatim NCERT PDF paragraphs."""

    def __init__(self) -> None:
        self.client = chromadb.PersistentClient(path=str(CHROMA_PERSIST_DIR))
        self.embedding_fn = _build_embedding_function()
        self.collection = self.client.get_or_create_collection(
            name=CHROMA_COLLECTION,
            embedding_function=self.embedding_fn,
            metadata={"hnsw:space": "cosine"},
        )

    def count(self) -> int:
        return int(self.collection.count())

    def ingest_pdf(
        self,
        pdf_path: Path,
        grade: str = "",
        subject: str = "",
        chapter: str = "",
        source_label: str = "",
    ) -> dict[str, Any]:
        """Extract, chunk, and index a PDF idempotently with exact page metadata."""
        resolved = pdf_path.resolve()
        if not resolved.exists() or not resolved.is_file():
            raise FileNotFoundError(f"PDF not found: {resolved.name}")

        source_file = source_label.strip() or resolved.name
        chunks = extract_page_chunks(resolved)
        if not chunks:
            raise ValueError(
                f"No readable text paragraphs found in '{source_file}'. "
                "Scanned image-only PDFs require OCR before ingestion."
            )

        # Remove prior chunks for this source so re-ingestion stays idempotent
        self.collection.delete(where={"source_file": source_file})

        ids: list[str] = []
        documents: list[str] = []
        metadatas: list[dict[str, Any]] = []

        norm_grade = grade.strip()
        norm_subject = subject.strip()
        norm_chapter = chapter.strip()

        for item in chunks:
            chunk_id = f"{source_file}::p{item['page']}::c{item['chunk_index']}"
            ids.append(chunk_id)
            documents.append(item["text"])
            metadatas.append(
                {
                    "source_file": source_file,
                    "page": int(item["page"]),
                    "chunk_index": int(item["chunk_index"]),
                    "grade": norm_grade,
                    "subject": norm_subject,
                    "chapter": norm_chapter,
                }
            )

        # Upsert in batches to stay well within ChromaDB limits
        batch_size = 64
        for start in range(0, len(ids), batch_size):
            end = start + batch_size
            self.collection.upsert(
                ids=ids[start:end],
                documents=documents[start:end],
                metadatas=metadatas[start:end],
            )

        pages_indexed = len({c["page"] for c in chunks})
        return {
            "source_file": source_file,
            "grade": norm_grade,
            "subject": norm_subject,
            "chapter": norm_chapter,
            "pages_indexed": pages_indexed,
            "chunks_indexed": len(chunks),
        }

    def _build_where(
        self, grade: str = "", subject: str = "", chapter: str = ""
    ) -> dict[str, Any] | None:
        clauses: list[dict[str, str]] = []
        if grade.strip():
            clauses.append({"grade": grade.strip()})
        if subject.strip():
            clauses.append({"subject": subject.strip()})
        if chapter.strip():
            clauses.append({"chapter": chapter.strip()})
        if not clauses:
            return None
        if len(clauses) == 1:
            return clauses[0]
        return {"$and": clauses}

    def retrieve(
        self,
        query: str,
        grade: str = "",
        subject: str = "",
        chapter: str = "",
        top_k: int = 4,
    ) -> list[RetrievedChunk]:
        """Search verbatim NCERT chunks with metadata filtering and safe widening."""
        total = self.count()
        if total == 0:
            return []

        clean_query = query.strip()
        if not clean_query:
            return []

        k = max(1, min(int(top_k), 10, total))

        # Progressive filter relaxation: exact match -> grade+subject -> unfiltered
        filter_attempts = [
            self._build_where(grade, subject, chapter),
            self._build_where(grade, subject, ""),
            None,
        ]

        seen_filters: list[str] = []
        result: dict[str, Any] | None = None

        for where_clause in filter_attempts:
            sig = repr(where_clause)
            if sig in seen_filters:
                continue
            seen_filters.append(sig)

            query_kwargs: dict[str, Any] = {
                "query_texts": [clean_query],
                "n_results": k,
                "include": ["documents", "metadatas", "distances"],
            }
            if where_clause is not None:
                query_kwargs["where"] = where_clause

            candidate = self.collection.query(**query_kwargs)
            docs = (candidate.get("documents") or [[]])[0]
            if docs:
                result = candidate
                break

        if not result:
            return []

        ids = (result.get("ids") or [[]])[0]
        docs = (result.get("documents") or [[]])[0]
        metas = (result.get("metadatas") or [[]])[0]
        dists = (result.get("distances") or [[]])[0]

        hits: list[RetrievedChunk] = []
        for idx, doc_text in enumerate(docs):
            meta = metas[idx] if idx < len(metas) and metas[idx] else {}
            distance = float(dists[idx]) if idx < len(dists) else 1.0
            similarity = round(max(0.0, min(1.0, 1.0 - distance)), 4)
            hits.append(
                RetrievedChunk(
                    text=doc_text,
                    source_file=str(meta.get("source_file", "NCERT Textbook")),
                    page=int(meta.get("page", 1)),
                    grade=str(meta.get("grade", "")),
                    subject=str(meta.get("subject", "")),
                    chapter=str(meta.get("chapter", "")),
                    score=similarity,
                    chunk_id=str(ids[idx]) if idx < len(ids) else "",
                )
            )

        return hits

    def list_documents(self) -> list[dict[str, Any]]:
        """Aggregate indexed textbook files and chunk counts."""
        if self.count() == 0:
            return []

        raw = self.collection.get(include=["metadatas"])
        metas = raw.get("metadatas") or []

        by_source: dict[str, dict[str, Any]] = {}
        for meta in metas:
            if not meta:
                continue
            src = str(meta.get("source_file", "unknown.pdf"))
            entry = by_source.setdefault(
                src,
                {
                    "source_file": src,
                    "grade": str(meta.get("grade", "")),
                    "subject": str(meta.get("subject", "")),
                    "chapter": str(meta.get("chapter", "")),
                    "chunk_count": 0,
                    "pages": set(),
                },
            )
            entry["chunk_count"] += 1
            if meta.get("page") is not None:
                entry["pages"].add(int(meta["page"]))

        docs: list[dict[str, Any]] = []
        for entry in sorted(by_source.values(), key=lambda x: x["source_file"]):
            pages = sorted(entry.pop("pages"))
            entry["page_count"] = len(pages)
            docs.append(entry)
        return docs

    def delete_document(self, source_file: str) -> int:
        """Delete all vector chunks belonging to a given source filename."""
        safe_name = sanitize_pdf_filename(source_file)
        existing = self.collection.get(where={"source_file": safe_name}, include=[])
        count = len(existing.get("ids") or [])
        if count > 0:
            self.collection.delete(where={"source_file": safe_name})
        return count
