from langchain_chroma import Chroma
from langchain_core.vectorstores import VectorStoreRetriever
from app.config import get_settings
from app.rag.embeddings import GeminiEmbeddings

settings = get_settings()

_vectorstore: Chroma | None = None


def get_vectorstore() -> Chroma:
    global _vectorstore
    if _vectorstore is None:
        embeddings = GeminiEmbeddings(
            api_key=settings.GOOGLE_API_KEY,
            model="models/gemini-embedding-001",
        )
        _vectorstore = Chroma(
            collection_name="fitcopilot_knowledge",
            embedding_function=embeddings,
            persist_directory=settings.CHROMA_PERSIST_DIR,
        )
    return _vectorstore


def get_retriever(k: int = 5) -> VectorStoreRetriever:
    """Return a retriever that fetches top-k relevant chunks."""
    return get_vectorstore().as_retriever(
        search_type="similarity",
        search_kwargs={"k": k},
    )


def get_category_retriever(category: str, k: int = 4) -> VectorStoreRetriever:
    """Return a retriever filtered by category (nutrition/exercises/supplements/indian_foods)."""
    return get_vectorstore().as_retriever(
        search_type="similarity",
        search_kwargs={
            "k": k,
            "filter": {"category": category},
        },
    )
