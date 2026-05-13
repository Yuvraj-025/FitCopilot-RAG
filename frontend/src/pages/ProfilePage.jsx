import toast from 'react-hot-toast'
import ProfilePanel from '../components/ProfilePanel'
import { useProfile } from '../hooks/useProfile'
import { User } from 'lucide-react'

export default function ProfilePage() {
  const { user, profile, isLoading, saveProfile } = useProfile()

  const handleSave = async (data) => {
    try {
      await saveProfile(data)
      toast.success('Profile saved! FitCopilot will now personalize your responses.')
    } catch {
      toast.error('Failed to save profile. Please try again.')
    }
  }

  return (
    <div style={{
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-bg-secondary)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <User size={18} color="var(--accent)" />
        <div>
          <h1 style={{ fontSize: '16px', fontWeight: 700 }}>Your Profile</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>
            The more detail you provide, the more personalized your fitness advice
          </p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
        {user ? (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <ProfilePanel profile={profile} onSave={handleSave} isLoading={isLoading} />
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Please create an account first.
          </div>
        )}
      </div>
    </div>
  )
}
