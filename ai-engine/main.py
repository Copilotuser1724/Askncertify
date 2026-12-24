"""FastAPI RAG microservice serving verbatim NCERT textbook paragraphs with exact page citations."""

from __future__ import annotations

import hmac
from contextlib import asynccontextmanager
from typing import Any

from fastapi import Depends, FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from config import (
    ALLOWED_ORIGINS,
    CHROMA_COLLECTION,
    EMBEDDING_MODEL,
    MAX_UPLOAD_BYTES,
    RAG_API_KEY,
)
from rag_pipeline import (
    NCERTVectorStore,
    resolve_pdf_path,
    sanitize_pdf_filename,
    validate_pdf_bytes,
)

store: NCERTVectorStore | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global store
    store = NCERTVectorStore()
    print(
        f"[RAG] Ready — collection '{CHROMA_COLLECTION}' has {store.count()} chunks."
    )
    yield


app = FastAPI(
    title="Askncertify NCERT RAG Engine",
    description=(
        "FastAPI + ChromaDB retrieval service grounding Askncertify answers in "
        "verbatim NCERT PDF paragraphs with exact page citations."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Content-Type", "X-RAG-API-Key"],
)


def get_store() -> NCERTVectorStore:
    if store is None:
        raise HTTPException(status_code=503, detail="Vector store is not initialized yet.")
    return store


def verify_api_key(x_rag_api_key: str | None = Header(default=None)) -> None:
    """Enforce optional shared API key when RAG_API_KEY is configured."""
    if not RAG_API_KEY:
        return
    if not x_rag_api_key or not hmac.compare_digest(x_rag_api_key, RAG_API_KEY):
        raise HTTPException(status_code=401, detail="Invalid or missing X-RAG-API-Key.")


class RetrieveRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=2000)
    grade: str = Field(default="", max_length=40)
    subject: str = Field(default="", max_length=60)
    chapter: str = Field(default="", max_length=160)
    top_k: int = Field(default=4, ge=1, le=10)


class CitationChunk(BaseModel):
    text: str
    source_file: str
    page: int
    grade: str
    subject: str
    chapter: str
    score: float
    chunk_id: str


class RetrieveResponse(BaseModel):
    query: str
    count: int
    chunks: list[CitationChunk]


@app.get("/health")
def health() -> dict[str, Any]:
    vec_store = get_store()
    return {
        "status": "ok",
        "collection": CHROMA_COLLECTION,
        "embedding_model": EMBEDDING_MODEL,
        "total_chunks": vec_store.count(),
        "documents": len(vec_store.list_documents()),
    }


@app.post("/retrieve", response_model=RetrieveResponse)
def retrieve(
    payload: RetrieveRequest,
    vec_store: NCERTVectorStore = Depends(get_store),
    _: None = Depends(verify_api_key),
) -> RetrieveResponse:
    hits = vec_store.retrieve(
        query=payload.query,
        grade=payload.grade,
        subject=payload.subject,
        chapter=payload.chapter,
        top_k=payload.top_k,
    )
    return RetrieveResponse(
        query=payload.query,
        count=len(hits),
        chunks=[CitationChunk(**hit.to_dict()) for hit in hits],
    )


@app.get("/documents")
def list_documents(
    vec_store: NCERTVectorStore = Depends(get_store),
    _: None = Depends(verify_api_key),
) -> dict[str, Any]:
    docs = vec_store.list_documents()
    return {"count": len(docs), "documents": docs}


@app.post("/ingest")
async def ingest_pdf_upload(
    file: UploadFile = File(...),
    grade: str = Form(default=""),
    subject: str = Form(default=""),
    chapter: str = Form(default=""),
    vec_store: NCERTVectorStore = Depends(get_store),
    _: None = Depends(verify_api_key),
) -> dict[str, Any]:
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only .pdf files are accepted.")

    raw_bytes = await file.read()
    if len(raw_bytes) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"PDF exceeds maximum upload size of {MAX_UPLOAD_BYTES // (1024 * 1024)} MB.",
        )

    try:
        validate_pdf_bytes(raw_bytes)
        safe_name = sanitize_pdf_filename(file.filename)
        dest_path = resolve_pdf_path(safe_name)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    dest_path.write_bytes(raw_bytes)

    try:
        summary = vec_store.ingest_pdf(
            pdf_path=dest_path,
            grade=grade[:40],
            subject=subject[:60],
            chapter=chapter[:160],
            source_label=safe_name,
        )
    except ValueError as exc:
        dest_path.unlink(missing_ok=True)
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=500, detail="Failed to process and index the uploaded PDF."
        ) from exc

    return {"status": "indexed", **summary}


@app.delete("/documents/{source_file}")
def delete_document(
    source_file: str,
    vec_store: NCERTVectorStore = Depends(get_store),
    _: None = Depends(verify_api_key),
) -> dict[str, Any]:
    try:
        safe_name = sanitize_pdf_filename(source_file)
        pdf_path = resolve_pdf_path(safe_name)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    removed_chunks = vec_store.delete_document(safe_name)
    file_deleted = False
    if pdf_path.exists() and pdf_path.is_file():
        pdf_path.unlink()
        file_deleted = True

    if removed_chunks == 0 and not file_deleted:
        raise HTTPException(status_code=404, detail="Document not found.")

    return {
        "status": "deleted",
        "source_file": safe_name,
        "chunks_removed": removed_chunks,
        "file_deleted": file_deleted,
    }
