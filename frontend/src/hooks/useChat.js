import { useState, useCallback, useRef, useEffect } from 'react'
import { sendMessage, getChatHistory, getUserSessions } from '../api/client'

const STORAGE_KEY = 'fitcopilot_user'

export function useChat() {
  const [messages, setMessages] = useState([])
  const [sessionId, setSessionId] = useState(null)
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const bottomRef = useRef(null)

  const user = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const loadSession = useCallback(async (sid) => {
    try {
      const res = await getChatHistory(sid)
      setMessages(res.data.messages || [])
      setSessionId(sid)
    } catch (e) {
      setError('Failed to load session')
    }
  }, [])

  const loadUserSessions = useCallback(async () => {
    if (!user) return
    try {
      const res = await getUserSessions(user.id)
      setSessions(res.data)
    } catch (e) {
      // Silent fail
    }
  }, [user?.id])

  const sendChatMessage = useCallback(async (message) => {
    if (!user || !message.trim()) return

    const userMsg = { role: 'user', content: message, id: Date.now() }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)
    setError(null)

    try {
      const res = await sendMessage({
        user_id: user.id,
        session_id: sessionId,
        message,
      })
      const { message: reply, session_id: newSessionId } = res.data
      setSessionId(newSessionId)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply, id: Date.now() + 1 },
      ])
      // Reload sessions list to show the new/updated session
      await loadUserSessions()
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong')
      setMessages((prev) => prev.slice(0, -1)) // Remove the optimistic user message
    } finally {
      setIsLoading(false)
    }
  }, [user, sessionId, loadUserSessions])

  const startNewChat = useCallback(() => {
    setMessages([])
    setSessionId(null)
    setError(null)
  }, [])

  return {
    messages,
    sessionId,
    sessions,
    isLoading,
    error,
    bottomRef,
    sendChatMessage,
    loadSession,
    loadUserSessions,
    startNewChat,
  }
}
