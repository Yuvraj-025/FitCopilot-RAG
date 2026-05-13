"""
Orchestrates the RAG call, saves messages to PostgreSQL, and manages chat sessions.
"""
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.models.chat import ChatSession, ChatMessage
from app.models.user import User
from app.rag.engine import run_chat
from app.services.profile_service import build_profile_context, build_anonymous_context


async def get_or_create_session(
    db: AsyncSession, user_id: str, session_id: str | None = None
) -> ChatSession:
    """Get existing session or create a new one."""
    if session_id:
        result = await db.execute(
            select(ChatSession)
            .where(ChatSession.id == session_id, ChatSession.user_id == user_id)
            .options(selectinload(ChatSession.messages))
        )
        session = result.scalar_one_or_none()
        if session:
            return session

    # Create new session
    session = ChatSession(user_id=user_id, title="New Chat")
    db.add(session)
    await db.flush()  # Get the ID without committing
    return session


async def get_chat_history(session: ChatSession) -> list[dict]:
    """Return the last 20 messages as dicts for the RAG chain."""
    return [
        {"role": msg.role, "content": msg.content}
        for msg in session.messages[-20:]
    ]


async def process_chat_message(
    db: AsyncSession,
    user_id: str,
    message: str,
    session_id: str | None = None,
) -> tuple[str, str]:
    """
    Main chat handler:
    1. Load/create session
    2. Build profile context
    3. Run RAG chain
    4. Save user + assistant messages
    5. Return (response, session_id)
    """
    # Load session with messages
    session = await get_or_create_session(db, user_id, session_id)

    # Load user with profile for context
    result = await db.execute(
        select(User)
        .where(User.id == user_id)
        .options(selectinload(User.profile))
    )
    user = result.scalar_one_or_none()

    profile_context = build_profile_context(user) if user else build_anonymous_context()
    chat_history = await get_chat_history(session)

    # Run RAG chain
    response = await run_chat(message, profile_context, chat_history)

    # Auto-title the session from first message
    if len(session.messages) == 0:
        session.title = message[:60] + ("..." if len(message) > 60 else "")

    # Save messages
    user_msg = ChatMessage(session_id=session.id, role="user", content=message)
    assistant_msg = ChatMessage(session_id=session.id, role="assistant", content=response)
    db.add(user_msg)
    db.add(assistant_msg)

    return response, session.id
