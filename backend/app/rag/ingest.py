"""
RAG Data Ingestion Script
Run once to populate ChromaDB with fitness/nutrition knowledge.

Usage:
    cd backend
    python -m app.rag.ingest
"""
import sys
from pathlib import Path

# Add project root to path
sys.path.insert(0, str(Path(__file__).parent.parent.parent))

from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from app.config import get_settings
from app.rag.embeddings import GeminiEmbeddings

settings = get_settings()

DATA_DIR = Path(__file__).parent.parent.parent / "data"
CHROMA_DIR = settings.CHROMA_PERSIST_DIR

DATA_FILES = [
    ("nutrition.txt", "nutrition"),
    ("exercises.txt", "exercises"),
    ("supplements.txt", "supplements"),
    ("indian_foods.txt", "indian_foods"),
]


def ingest():
    print(f"🔄 Starting RAG ingestion from {DATA_DIR}")
    print(f"📁 ChromaDB will be persisted to: {CHROMA_DIR}")

    embeddings = GeminiEmbeddings(
        api_key=settings.GOOGLE_API_KEY,
        model="models/gemini-embedding-001",
    )

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=600,
        chunk_overlap=80,
        separators=["\n===", "\n\n", "\n", " "],
    )

    all_docs = []
    for filename, category in DATA_FILES:
        filepath = DATA_DIR / filename
        if not filepath.exists():
            print(f"⚠️  {filename} not found, skipping.")
            continue

        loader = TextLoader(str(filepath), encoding="utf-8")
        raw_docs = loader.load()
        chunks = splitter.split_documents(raw_docs)

        for doc in chunks:
            doc.metadata["category"] = category
            doc.metadata["source"] = filename

        all_docs.extend(chunks)
        print(f"✅ {filename}: {len(chunks)} chunks")

    if not all_docs:
        print("❌ No documents to ingest.")
        return

    print(f"\n📊 Total chunks to embed: {len(all_docs)}")
    print("⏳ Embedding with Gemini gemini-embedding-001 and storing in ChromaDB...")

    vectorstore = Chroma.from_documents(
        documents=all_docs,
        embedding=embeddings,
        persist_directory=CHROMA_DIR,
        collection_name="fitcopilot_knowledge",
    )

    print(f"\n✅ Ingestion complete! {len(all_docs)} chunks stored in ChromaDB.")
    print(f"   Collection: fitcopilot_knowledge")
    print(f"   Location: {CHROMA_DIR}")


if __name__ == "__main__":
    ingest()
