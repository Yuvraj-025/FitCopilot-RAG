import ChatWindow from '../components/ChatWindow'
import ChatInput from '../components/ChatInput'
import { useChat } from '../hooks/useChat'

export default function ChatPage() {
  const {
    messages, isLoading, error, bottomRef,
    sendChatMessage,
  } = useChat()

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Error Banner */}
      {error && (
        <div style={{
          padding: '10px 20px',
          background: 'rgba(252, 129, 129, 0.1)',
          borderBottom: '1px solid rgba(252, 129, 129, 0.2)',
          color: 'var(--color-error)',
          fontSize: '13px',
        }}>
          ⚠️ {error}
        </div>
      )}

      <ChatWindow messages={messages} isLoading={isLoading} bottomRef={bottomRef} />
      <ChatInput onSend={sendChatMessage} isLoading={isLoading} hasMessages={messages.length > 0} />
    </div>
  )
}
