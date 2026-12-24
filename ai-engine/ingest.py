"""CLI utility to batch-ingest NCERT textbook PDFs into ChromaDB.

Examples:
    python ingest.py --pdf ./data/pdfs/class8_science_ch1.pdf --grade "Class 8" --subject "Science" --chapter "The Amazing World of Science"
    python ingest.py --dir ./data/pdfs --grade "Class 8" --subject "Science"
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from config import PDF_DIR
from rag_pipeline import NCERTVectorStore, sanitize_pdf_filename


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Ingest verbatim NCERT PDFs into Askncertify's ChromaDB index."
    )
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--pdf", type=str, help="Path to a single NCERT PDF file.")
    target.add_argument(
        "--dir",
        type=str,
        default=None,
        help=f"Directory of PDFs to ingest (e.g. {PDF_DIR}).",
    )
    parser.add_argument("--grade", type=str, default="", help="Grade label, e.g. 'Class 8'.")
    parser.add_argument("--subject", type=str, default="", help="Subject name, e.g. 'Science'.")
    parser.add_argument("--chapter", type=str, default="", help="Chapter title.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    store = NCERTVectorStore()

    if args.pdf:
        pdf_path = Path(args.pdf).resolve()
        if not pdf_path.exists() or pdf_path.suffix.lower() != ".pdf":
            print(f"Error: PDF file not found: {pdf_path}", file=sys.stderr)
            return 1
        label = sanitize_pdf_filename(pdf_path.name)
        summary = store.ingest_pdf(
            pdf_path=pdf_path,
            grade=args.grade,
            subject=args.subject,
            chapter=args.chapter,
            source_label=label,
        )
        print(
            f"Indexed {summary['source_file']}: "
            f"{summary['chunks_indexed']} chunks across {summary['pages_indexed']} pages."
        )
        return 0

    target_dir = Path(args.dir).resolve()
    if not target_dir.is_dir():
        print(f"Error: Directory not found: {target_dir}", file=sys.stderr)
        return 1

    pdf_files = sorted(target_dir.glob("*.pdf"))
    if not pdf_files:
        print(f"No PDF files found in {target_dir}.")
        return 0

    total_chunks = 0
    for pdf_path in pdf_files:
        chapter_name = args.chapter or pdf_path.stem.replace("_", " ").replace("-", " ").title()
        label = sanitize_pdf_filename(pdf_path.name)
        try:
            summary = store.ingest_pdf(
                pdf_path=pdf_path,
                grade=args.grade,
                subject=args.subject,
                chapter=chapter_name,
                source_label=label,
            )
            total_chunks += summary["chunks_indexed"]
            print(
                f"  [OK] {summary['source_file']} -> "
                f"{summary['chunks_indexed']} chunks ({summary['pages_indexed']} pages)"
            )
        except Exception as exc:
            print(f"  [SKIP] {pdf_path.name}: {exc}", file=sys.stderr)

    print(f"Done. Total chunks indexed in this run: {total_chunks}. Store count: {store.count()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
