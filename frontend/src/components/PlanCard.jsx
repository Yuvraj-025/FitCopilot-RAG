import { useState } from 'react'
import { ChevronDown, ChevronRight, Dumbbell, Utensils, Calendar } from 'lucide-react'

function WorkoutDay({ day, data }) {
  const [open, setOpen] = useState(false)
  const isRest = !data?.exercises?.length

  return (
    <div style={{
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      marginBottom: '8px',
    }}>
      <button
        onClick={() => !isRest && setOpen(o => !o)}
        style={{
          width: '100%',
          padding: '12px 16px',
          background: isRest ? 'var(--color-surface)' : 'var(--color-surface-2)',
          border: 'none',
          display: 'flex', alignItems: 'center', gap: '10px',
          cursor: isRest ? 'default' : 'pointer',
          fontFamily: 'var(--font-body)',
          color: 'var(--text-primary)',
          transition: 'background var(--transition-fast)',
        }}
      >
        <span style={{ fontWeight: 700, fontSize: '13px', width: '80px', color: 'var(--accent)' }}>{day}</span>
        <span style={{ flex: 1, fontSize: '13px', textAlign: 'left', color: isRest ? 'var(--text-muted)' : 'var(--text-secondary)' }}>
          {isRest ? '— Rest Day' : data?.focus || 'Training'}
        </span>
        {!isRest && (open
          ? <ChevronDown size={14} color="var(--text-muted)" />
          : <ChevronRight size={14} color="var(--text-muted)" />
        )}
      </button>
      {open && data?.exercises && (
        <div style={{ padding: '12px 16px', background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
          {data.exercises.map((ex, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '1fr auto auto auto',
              gap: '8px 16px',
              padding: '8px 0',
              borderBottom: i < data.exercises.length - 1 ? '1px solid var(--color-border)' : 'none',
              alignItems: 'center',
            }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{ex.name}</span>
              <span className="badge badge-accent">{ex.sets} sets</span>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{ex.reps} reps</span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{ex.rest_seconds}s rest</span>
              {ex.notes && (
                <span style={{ gridColumn: '1/-1', fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  💡 {ex.notes}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function MealPlanCard({ plan }) {
  const meals = plan?.plan_json?.meals || []
  const macros = plan?.plan_json?.macros || {}

  return (
    <div>
      {/* Macros bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr',
        gap: '10px', marginBottom: '16px',
      }}>
        {[
          { label: 'Calories', value: plan.calorie_target || '—', unit: 'kcal', color: 'var(--accent)' },
          { label: 'Protein', value: macros.protein_g || '—', unit: 'g', color: '#63b3ed' },
          { label: 'Carbs', value: macros.carbs_g || '—', unit: 'g', color: 'var(--color-warning)' },
          { label: 'Fat', value: macros.fat_g || '—', unit: 'g', color: '#fc8181' },
        ].map(({ label, value, unit, color }) => (
          <div key={label} style={{
            padding: '12px',
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '18px', fontWeight: 700, color, fontFamily: 'var(--font-heading)' }}>
              {value}<span style={{ fontSize: '11px', marginLeft: '2px' }}>{unit}</span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {meals.map((meal, i) => (
        <div key={i} style={{
          padding: '12px 0',
          borderBottom: i < meals.length - 1 ? '1px solid var(--color-border)' : 'none',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontWeight: 700, fontSize: '13px', color: 'var(--accent)' }}>{meal.meal}</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              {meal.total_calories} kcal · {meal.total_protein_g}g protein
            </span>
          </div>
          {meal.items?.map((item, j) => (
            <div key={j} style={{
              display: 'flex', justifyContent: 'space-between',
              padding: '4px 0',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}>
              <span>{item.food} <span style={{ color: 'var(--text-muted)' }}>({item.amount})</span></span>
              <span>{item.calories} kcal · {item.protein_g}g P</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function PlanCard({ type, plan }) {
  const isWorkout = type === 'workout'
  const weeklyPlan = plan?.plan_json?.weekly_plan || {}
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        {isWorkout ? <Dumbbell size={18} color="var(--accent)" /> : <Utensils size={18} color="var(--accent)" />}
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 700 }}>
            {isWorkout ? `${plan.goal || 'Workout'} Plan` : `${plan.calorie_target || '—'} kcal Meal Plan`}
          </h3>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {new Date(plan.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
        </div>
      </div>

      {isWorkout ? (
        days.map(day => (
          <WorkoutDay key={day} day={day} data={weeklyPlan[day]} />
        ))
      ) : (
        <MealPlanCard plan={plan} />
      )}
    </div>
  )
}
