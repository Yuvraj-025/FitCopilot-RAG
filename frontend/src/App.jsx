import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/Sidebar'
import ChatPage from './pages/ChatPage'
import ProfilePage from './pages/ProfilePage'
import PlansPage from './pages/PlansPage'
import SchedulePage from './pages/SchedulePage'
import { useProfile } from './hooks/useProfile'
import { useChat } from './hooks/useChat'
import OnboardingModal from './components/OnboardingModal'

function AppLayout() {
  const { user, logout } = useProfile()
  const {
    sessions, startNewChat, loadSession, loadUserSessions,
  } = useChat()

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <Sidebar
        user={user}
        sessions={sessions}
        onNewChat={startNewChat}
        onLoadSession={loadSession}
        onLogout={logout}
        onLoadSessions={loadUserSessions}
      />
      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/chat" replace />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  const { user, login, isLoading, error } = useProfile()

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--color-border)',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
          },
          success: {
            iconTheme: { primary: 'var(--accent)', secondary: '#0a0e1a' },
          },
        }}
      />
      {!user ? (
        <OnboardingModal onLogin={login} isLoading={isLoading} error={error} />
      ) : (
        <AppLayout />
      )}
    </BrowserRouter>
  )
}
