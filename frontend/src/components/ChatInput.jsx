import { useState, useRef } from 'react'
import { Send, Mic } from 'lucide-react'

const QUICK_ACTIONS = [
  'Generate 4-day workout plan',
  'High-protein vegetarian meal plan',
  'Calculate my macros',
  'Compare Indian creatine brands',
  'Cardio plan for fat loss',
]

export default function ChatInput({ onSend, isLoading, hasMessages }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  const handleSend = () => {
    const msg = value.trim()
    if (!msg || isLoading) return
    setValue('')
    textareaRef.current.style.height = 'auto'
    onSend(msg)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e) => {
    setValue(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px'
  }

  const handleQuickAction = (action) => {
    // Strip emoji prefix
    const text = action.replace(/^[\u{1F000}-\u{1FFFF}]|^[^\w\s]/u, '').trim()
    onSend(text)
  }

  return (
    <div style={{
      padding: '16px 20px 20px',
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-bg-secondary)',
    }}>
      {/* Quick action chips */}
      {!hasMessages && (
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '8px',
          marginBottom: '12px',
        }}>
          {QUICK_ACTIONS.map((action, i) => (
            <button
              key={i}
              id={`quick-action-${i}`}
              onClick={() => handleQuickAction(action)}
              disabled={isLoading}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                color: 'var(--text-secondary)',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                fontFamily: 'var(--font-body)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
                e.currentTarget.style.background = 'var(--accent-dim)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.color = 'var(--text-secondary)'
                e.currentTarget.style.background = 'var(--color-surface)'
              }}
            >
              {action}
            </button>
          ))}
        </div>
      )}

      {/* Input Row */}
      <div style={{
        display: 'flex',
        gap: '10px',
        alignItems: 'flex-end',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: '8px 8px 8px 16px',
        transition: 'border-color var(--transition-normal)',
      }}
        onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--accent)'}
        onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
      >
        <textarea
          id="chat-input"
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask FitCopilot anything about fitness, nutrition, or supplements..."
          rows={1}
          style={{
            flex: 1,
            resize: 'none',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            lineHeight: '1.5',
            maxHeight: '150px',
            overflowY: 'auto',
            padding: '4px 0',
          }}
        />
        <button
          id="btn-send"
          onClick={handleSend}
          disabled={!value.trim() || isLoading}
          style={{
            width: '36px', height: '36px', flexShrink: 0,
            borderRadius: '10px',
            border: 'none',
            background: value.trim() && !isLoading
              ? 'linear-gradient(135deg, var(--accent), #009978)'
              : 'var(--color-surface-2)',
            cursor: value.trim() && !isLoading ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all var(--transition-normal)',
            boxShadow: value.trim() && !isLoading ? '0 2px 8px rgba(0,212,170,0.3)' : 'none',
          }}
        >
          {isLoading
            ? <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }} />
            : <Send size={15} color={value.trim() ? '#0a0e1a' : 'var(--text-muted)'} strokeWidth={2.5} />
          }
        </button>
      </div>
      <div style={{ marginTop: '6px', textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)' }}>
        Press Enter to send · Shift+Enter for new line
      </div>
    </div>
  )
}
