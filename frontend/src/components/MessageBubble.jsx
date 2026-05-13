import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Bot, User } from 'lucide-react'

export default function MessageBubble({ role, content }) {
  const isAssistant = role === 'assistant'

  return (
    <div
      className="fade-in-up"
      style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'flex-start',
        flexDirection: isAssistant ? 'row' : 'row-reverse',
        padding: '4px 0',
      }}
    >
      {/* Avatar */}
      <div style={{
        width: '32px', height: '32px', flexShrink: 0,
        borderRadius: isAssistant ? '10px' : '50%',
        background: isAssistant
          ? 'linear-gradient(135deg, var(--accent), #009978)'
          : 'var(--color-surface-2)',
        border: isAssistant
          ? 'none'
          : '1px solid var(--color-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: isAssistant ? '0 2px 8px rgba(0,212,170,0.3)' : 'none',
      }}>
        {isAssistant
          ? <Bot size={16} color="#0a0e1a" strokeWidth={2.5} />
          : <User size={15} color="var(--text-secondary)" />
        }
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: '75%',
        background: isAssistant
          ? 'var(--color-surface)'
          : 'linear-gradient(135deg, rgba(0,212,170,0.15), rgba(0,153,120,0.1))',
        border: isAssistant
          ? '1px solid var(--color-border)'
          : '1px solid rgba(0,212,170,0.25)',
        borderRadius: isAssistant ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
        padding: '12px 16px',
        fontSize: '14px',
        lineHeight: '1.65',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {isAssistant ? (
          <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <span style={{ whiteSpace: 'pre-wrap' }}>{content}</span>
        )}
      </div>
    </div>
  )
}
