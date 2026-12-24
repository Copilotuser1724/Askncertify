# Askncertify AI Engine (Python + FastAPI + ChromaDB RAG)

A standalone retrieval-augmented generation (RAG) microservice that indexes verbatim NCERT textbook PDFs into **ChromaDB** and serves exact paragraph excerpts with 1-indexed **PDF page citations** to the Node/Express backend (`../server.ts`).

## Architecture

```text
NCERT PDFs (./data/pdfs/)
   │  PyMuPDF paragraph-aware extraction (preserves exact page numbers)
   ▼
ChromaDB PersistentClient (./chroma_db/)
   │  Cosine similarity + grade/subject/chapter metadata filtering
   ▼
FastAPI Microservice (http://127.0.0.1:8000)
   ├── GET    /health
   ├── POST   /retrieve
   ├── GET    /documents
   ├── POST   /ingest
   └── DELETE /documents/{source_file}
   ▲
   │  HTTP (RAG_SERVICE_URL + optional X-RAG-API-Key)
Express Backend (../server.ts) ──► Gemini API (grounded with verbatim excerpts)
```

If the Python service is not running, the Express server automatically skips RAG retrieval and continues answering normally without errors.

## Setup

```bash
cd ai-engine
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

## Ingesting NCERT PDFs

Option A — CLI batch ingestion:

```bash
python ingest.py \
  --pdf ./data/pdfs/class8_science_ch1.pdf \
  --grade "Class 8" \
  --subject "Science" \
  --chapter "Exploring the Investigative World of Science"
```

Or index an entire directory:

```bash
python ingest.py --dir ./data/pdfs --grade "Class 8" --subject "Science"
```

Option B — HTTP upload endpoint (while the server is running):

```bash
curl -X POST http://127.0.0.1:8000/ingest \
  -F "file=@./data/pdfs/class8_science_ch1.pdf" \
  -F "grade=Class 8" \
  -F "subject=Science" \
  -F "chapter=Exploring the Investigative World of Science"
```

## Running the Service

```bash
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

Then in the root `.env` of the Askncertify web app, set:

```env
RAG_SERVICE_URL="http://127.0.0.1:8000"
RAG_API_KEY=""
```

Interactive OpenAPI docs are available at `http://127.0.0.1:8000/docs`.
