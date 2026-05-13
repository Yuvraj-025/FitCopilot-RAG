"""
Custom LangChain Embeddings wrapper using google.generativeai directly.
Bypasses the broken batch_embed_contents path in langchain-google-genai 1.x.
"""
from typing import List
import google.generativeai as genai
from langchain_core.embeddings import Embeddings


class GeminiEmbeddings(Embeddings):
    """
    Wraps google.generativeai.embed_content for use with ChromaDB / LangChain.
    Uses text-embedding-004 via the v1 REST API (not the broken v1beta gRPC path).
    """

    def __init__(self, api_key: str, model: str = "models/gemini-embedding-001"):
        genai.configure(api_key=api_key)
        self.model = model

    def embed_documents(self, texts: List[str]) -> List[List[float]]:
        """Embed a batch of documents (chunked to respect API limits)."""
        all_embeddings = []
        # Gemini embed_content handles lists, but batch at 100 to be safe
        batch_size = 100
        for i in range(0, len(texts), batch_size):
            batch = texts[i : i + batch_size]
            result = genai.embed_content(
                model=self.model,
                content=batch,
                task_type="retrieval_document",
            )
            # result["embedding"] is a list of vectors when content is a list
            embeddings = result["embedding"]
            if isinstance(embeddings[0], float):
                # Single text returned as flat list — wrap it
                all_embeddings.append(embeddings)
            else:
                all_embeddings.extend(embeddings)
        return all_embeddings

    def embed_query(self, text: str) -> List[float]:
        """Embed a single query string."""
        result = genai.embed_content(
            model=self.model,
            content=text,
            task_type="retrieval_query",
        )
        return result["embedding"]
