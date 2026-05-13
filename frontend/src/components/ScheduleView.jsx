import { Dumbbell, Coffee, Utensils } from 'lucide-react'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function ScheduleView({ schedule }) {
  if (!schedule) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
        No schedule generated yet. Create workout and meal plans first.
      </div>
    )
  }

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '10px',
      }}>
        {DAYS.map((day, i) => {
          const data = schedule[day] || {}
          const isRest = !data.workout || data.workout === 'Rest Day' || data.workout === 'No workout plan generated yet'

          return (
            <div key={day} style={{
              padding: '14px 10px',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${isRest ? 'var(--color-border)' : 'var(--color-border-glow)'}`,
              background: isRest ? 'var(--color-surface)' : 'var(--color-surface-2)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minHeight: '160px',
            }}>
              <div style={{ textAlign: 'center', marginBottom: '4px' }}>
                <div style={{
                  fontSize: '11px', fontWeight: 700,
                  color: isRest ? 'var(--text-muted)' : 'var(--accent)',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>
                  {DAY_SHORT[i]}
                </div>
              </div>

              {isRest ? (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Rest Day</span>
                </div>
              ) : (
                <>
                  <div style={{
                    background: 'var(--accent-dim)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '8px',
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'flex-start',
                  }}>
                    <Dumbbell size={12} color="var(--accent)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: 'var(--accent)', lineHeight: '1.4' }}>
                      {data.workout?.focus || 'Training'}
                    </span>
                  </div>

                  {data.meal_summary && (
                    <div style={{
                      background: 'rgba(99, 179, 237, 0.08)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '8px',
                      display: 'flex',
                      gap: '6px',
                      alignItems: 'flex-start',
                    }}>
                      <Utensils size={12} color="#63b3ed" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span style={{ fontSize: '10px', color: '#63b3ed', lineHeight: '1.4' }}>
                        {data.meal_summary}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
