import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  MessageSquare, User, Dumbbell, Calendar, Plus,
  LogOut, Zap, ChevronRight
} from 'lucide-react'

const navItems = [
  { icon: MessageSquare, label: 'Chat', path: '/chat' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Dumbbell, label: 'Plans', path: '/plans' },
  { icon: Calendar, label: 'Schedule', path: '/schedule' },
]

export default function Sidebar({
  user, sessions, onNewChat, onLoadSession, onLogout, onLoadSessions
}) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    onLoadSessions?.()
  }, [])

  return (
    <aside style={{
      width: '260px',
      minWidth: '260px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-bg-secondary)',
      borderRight: '1px solid var(--color-border)',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Logo */}
      <div style={{
        padding: '20px 20px 16px',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <div style={{
          width: '34px', height: '34px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, var(--accent), #009978)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)',
        }}>
          <Zap size={18} color="#0a0e1a" strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>
            FitCopilot
          </div>
        </div>
      </div>

      {/* New Chat Button */}
      <div style={{ padding: '12px 12px 4px' }}>
        <button
          id="btn-new-chat"
          className="btn btn-ghost"
          style={{ width: '100%', justifyContent: 'flex-start', gap: '8px' }}
          onClick={() => { onNewChat(); navigate('/chat') }}
        >
          <Plus size={15} />
          New Chat
        </button>
      </div>

      {/* Nav Items */}
      <nav style={{ padding: '4px 12px' }}>
        {navItems.map(({ icon: Icon, label, path }) => {
          const active = pathname.startsWith(path)
          return (
            <button
              key={path}
              id={`nav-${label.toLowerCase()}`}
              onClick={() => navigate(path)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 12px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: active ? 600 : 400,
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                background: active ? 'var(--accent-dim)' : 'transparent',
                transition: 'all var(--transition-fast)',
                textAlign: 'left',
                marginBottom: '2px',
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = 'var(--color-surface-2)'
                  e.currentTarget.style.color = 'var(--text-primary)'
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                }
              }}
            >
              <Icon size={15} />
              {label}
              {active && <ChevronRight size={13} style={{ marginLeft: 'auto' }} />}
            </button>
          )
        })}
      </nav>

      {/* Chat History */}
      {sessions.length > 0 && (
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '8px 12px 0' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 4px 8px' }}>
            Recent Chats
          </div>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {sessions.slice(0, 20).map((s) => (
              <button
                key={s.id}
                onClick={() => { onLoadSession(s.id); navigate('/chat') }}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--color-surface-2)'
                  e.currentTarget.style.color = 'var(--text-primary)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                }}
              >
                💬 {s.title || 'Untitled'}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ flex: sessions.length === 0 ? 1 : 0 }} />

      {/* User footer */}
      <div style={{
        padding: '12px',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <div style={{
          width: '32px', height: '32px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-dim), var(--color-surface-2))',
          border: '1px solid var(--color-border-glow)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 700, color: 'var(--accent)',
          flexShrink: 0,
        }}>
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.name || 'Guest'}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.email || ''}
          </div>
        </div>
        <button className="btn-icon" onClick={onLogout} title="Logout" id="btn-logout">
          <LogOut size={14} />
        </button>
      </div>
    </aside>
  )
}
