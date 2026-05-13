"""
LangChain RAG Engine — NVIDIA NIM DeepSeek-V4-Flash via OpenAI-compatible API
NVIDIA NIM is fully OpenAI-compatible, so we use ChatOpenAI with a custom base_url.
This avoids the dependency conflicts of langchain-nvidia-ai-endpoints.
"""
import json
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough, RunnableLambda
from langchain_core.messages import HumanMessage, AIMessage

from app.config import get_settings
from app.rag.retriever import get_retriever, get_category_retriever
from app.rag.prompts import FITCOPILOT_PROMPT, WORKOUT_PLAN_PROMPT, MEAL_PLAN_PROMPT

settings = get_settings()

NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1"
NVIDIA_MODEL = "deepseek-ai/deepseek-v4-flash"


def get_llm(temperature: float = 1.0) -> ChatOpenAI:
    """Chat LLM — DeepSeek-V4-Flash via NVIDIA NIM (OpenAI-compatible endpoint)."""
    return ChatOpenAI(
        model=NVIDIA_MODEL,
        openai_api_key=settings.NVIDIA_API_KEY,
        openai_api_base=NVIDIA_BASE_URL,
        temperature=temperature,
        max_tokens=16384,
        request_timeout=180,
        model_kwargs={"top_p": 0.95},
    )


def get_structured_llm() -> ChatOpenAI:
    """Lower temperature instance for structured JSON outputs (plans)."""
    return ChatOpenAI(
        model=NVIDIA_MODEL,
        openai_api_key=settings.NVIDIA_API_KEY,
        openai_api_base=NVIDIA_BASE_URL,
        temperature=0.3,
        max_tokens=8192,
        request_timeout=180,
        model_kwargs={"top_p": 0.9},
    )


def format_docs(docs) -> str:
    """Format retrieved documents into a single context string."""
    return "\n\n---\n\n".join(
        f"[Source: {doc.metadata.get('source', 'unknown')}]\n{doc.page_content}"
        for doc in docs
    )


def format_chat_history(history: list[dict]) -> list:
    """Convert stored chat messages to LangChain message objects."""
    messages = []
    for msg in history[-10:]:
        if msg["role"] == "user":
            messages.append(HumanMessage(content=msg["content"]))
        else:
            messages.append(AIMessage(content=msg["content"]))
    return messages


def build_chat_chain(profile_context: str, chat_history: list[dict]):
    retriever = get_retriever(k=6)
    llm = get_llm()
    formatted_history = format_chat_history(chat_history)

    chain = (
        {
            "context": RunnableLambda(lambda x: format_docs(retriever.invoke(x["question"]))),
            "profile_context": RunnablePassthrough() | RunnableLambda(lambda _: profile_context),
            "chat_history": RunnablePassthrough() | RunnableLambda(lambda _: formatted_history),
            "question": RunnableLambda(lambda x: x["question"]),
        }
        | FITCOPILOT_PROMPT
        | llm
        | StrOutputParser()
    )
    return chain


def build_workout_plan_chain(profile_context: str):
    retriever = get_category_retriever("exercises", k=8)
    llm = get_structured_llm()

    chain = (
        {
            "context": RunnableLambda(lambda x: format_docs(retriever.invoke(x["question"]))),
            "profile_context": RunnablePassthrough() | RunnableLambda(lambda _: profile_context),
            "question": RunnableLambda(lambda x: x["question"]),
        }
        | WORKOUT_PLAN_PROMPT
        | llm
        | StrOutputParser()
    )
    return chain


def build_meal_plan_chain(profile_context: str):
    retriever = get_category_retriever("indian_foods", k=8)
    llm = get_structured_llm()

    chain = (
        {
            "context": RunnableLambda(lambda x: format_docs(retriever.invoke(x["question"]))),
            "profile_context": RunnablePassthrough() | RunnableLambda(lambda _: profile_context),
            "question": RunnableLambda(lambda x: x["question"]),
        }
        | MEAL_PLAN_PROMPT
        | llm
        | StrOutputParser()
    )
    return chain


async def run_chat(question: str, profile_context: str, chat_history: list[dict]) -> str:
    chain = build_chat_chain(profile_context, chat_history)
    return await chain.ainvoke({"question": question})


async def run_workout_plan(goal: str, profile_context: str) -> dict:
    chain = build_workout_plan_chain(profile_context)
    raw = await chain.ainvoke({"question": goal})
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"raw_response": raw, "error": "Could not parse JSON"}


async def run_meal_plan(requirements: str, profile_context: str) -> dict:
    chain = build_meal_plan_chain(profile_context)
    raw = await chain.ainvoke({"question": requirements})
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"raw_response": raw, "error": "Could not parse JSON"}
