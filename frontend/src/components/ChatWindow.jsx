import MessageBubble from './MessageBubble'
import { Bot, Zap } from 'lucide-react'

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '4px 0' }}>
      <div style={{
        width: '32px', height: '32px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, var(--accent), #009978)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(0,212,170,0.3)',
        flexShrink: 0,
      }}>
        <Bot size={16} color="#0a0e1a" strokeWidth={2.5} />
      </div>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '4px 14px 14px 14px',
        padding: '14px 18px',
        display: 'flex', gap: '5px', alignItems: 'center',
      }}>
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      textAlign: 'center',
    }}>
      <div style={{
        width: '64px', height: '64px',
        borderRadius: '20px',
        background: 'linear-gradient(135deg, var(--accent), #009978)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px',
        boxShadow: 'var(--shadow-glow)',
      }}>
        <Zap size={28} color="#0a0e1a" strokeWidth={2.5} />
      </div>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '10px' }}>
        Welcome to <span className="gradient-text">FitCopilot</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', lineHeight: '1.7', fontSize: '14px' }}>
        Your AI-powered fitness and nutrition assistant. Ask me anything about workouts, macros, Indian meal planning, or supplements.
      </p>
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '10px',
        justifyContent: 'center', marginTop: '24px',
        maxWidth: '500px',
      }}>
        {[
          'Workout Plans',
          'Meal Planning',
          'Supplements',
          'Macro Calculator',
          'Indian Foods',
          'Weekly Schedule',
        ].map((tag) => (
          <span key={tag} className="badge badge-accent" style={{ fontSize: '12px', padding: '5px 12px' }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function ChatWindow({ messages, isLoading, bottomRef }) {
  return (
    <div style={{
      flex: 1,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px',
      gap: '8px',
    }}>
      {messages.length === 0 && !isLoading ? (
        <EmptyState />
      ) : (
        <>
          {messages.map((msg, i) => (
            <MessageBubble key={msg.id || i} role={msg.role} content={msg.content} />
          ))}
          {isLoading && <TypingIndicator />}
        </>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
