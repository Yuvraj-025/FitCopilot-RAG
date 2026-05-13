import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import ScheduleView from '../components/ScheduleView'
import { generateSchedule, getSchedule } from '../api/client'
import { Calendar, RefreshCw } from 'lucide-react'

export default function SchedulePage() {
  const [schedule, setSchedule] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const user = JSON.parse(localStorage.getItem('fitcopilot_user') || 'null')

  const fetchSchedule = async () => {
    if (!user) return
    setIsLoading(true)
    try {
      const res = await getSchedule(user.id)
      setSchedule(res.data.schedule)
    } catch {
      // No schedule yet
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!user) return
    setIsGenerating(true)
    try {
      toast.loading('Building your weekly schedule...', { id: 'gen-schedule' })
      const res = await generateSchedule(user.id)
      setSchedule(res.data.schedule)
      toast.success('Schedule generated!', { id: 'gen-schedule' })
    } catch (e) {
      toast.error('Failed to generate schedule', { id: 'gen-schedule' })
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => { fetchSchedule() }, [])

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
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Calendar size={18} color="var(--accent)" />
          <div>
            <h1 style={{ fontSize: '16px', fontWeight: 700 }}>Weekly Schedule</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>
              Your combined workout and nutrition schedule
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            id="btn-gen-schedule"
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={isGenerating}
            style={{ fontSize: '13px', padding: '8px 14px' }}
          >
            <RefreshCw size={14} />
            {isGenerating ? 'Generating...' : 'Regenerate'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
            <div className="spinner" style={{ width: '32px', height: '32px' }} />
          </div>
        ) : (
          <ScheduleView schedule={schedule} />
        )}
      </div>
    </div>
  )
}
