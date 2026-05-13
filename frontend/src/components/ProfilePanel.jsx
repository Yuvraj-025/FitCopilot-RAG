import { useState } from 'react'
import { User, Target, Activity, Leaf, AlertCircle, Flame, Save } from 'lucide-react'

const GOALS = ['bulk', 'cut', 'maintenance', 'strength']
const EXPERIENCE = ['beginner', 'intermediate', 'advanced']
const DIETS = ['non-veg', 'vegetarian', 'vegan', 'keto']

export default function ProfilePanel({ profile, onSave, isLoading }) {
  const [form, setForm] = useState({
    age: profile?.age ?? '',
    weight_kg: profile?.weight_kg ?? '',
    height_cm: profile?.height_cm ?? '',
    goal: profile?.goal ?? '',
    experience_level: profile?.experience_level ?? '',
    diet_preference: profile?.diet_preference ?? '',
    injuries: profile?.injuries ?? '',
    daily_calorie_target: profile?.daily_calorie_target ?? '',
  })

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {}
    if (form.age) payload.age = parseInt(form.age)
    if (form.weight_kg) payload.weight_kg = parseFloat(form.weight_kg)
    if (form.height_cm) payload.height_cm = parseFloat(form.height_cm)
    if (form.goal) payload.goal = form.goal
    if (form.experience_level) payload.experience_level = form.experience_level
    if (form.diet_preference) payload.diet_preference = form.diet_preference
    if (form.injuries) payload.injuries = form.injuries
    if (form.daily_calorie_target) payload.daily_calorie_target = parseInt(form.daily_calorie_target)
    onSave(payload)
  }

  // BMR preview
  let bmr = null
  if (form.weight_kg && form.height_cm && form.age) {
    bmr = Math.round((10 * form.weight_kg) + (6.25 * form.height_cm) - (5 * form.age) + 5)
  }

  const fieldStyle = {
    display: 'flex', flexDirection: 'column', gap: '6px',
  }
  const labelStyle = {
    fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)',
    letterSpacing: '0.03em', display: 'flex', alignItems: 'center', gap: '5px',
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Body Stats */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <User size={16} color="var(--accent)" />
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Body Stats</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Age</label>
            <input id="input-age" className="input" type="number" min="10" max="100"
              value={form.age} onChange={e => update('age', e.target.value)} placeholder="25" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Weight (kg)</label>
            <input id="input-weight" className="input" type="number" step="0.1"
              value={form.weight_kg} onChange={e => update('weight_kg', e.target.value)} placeholder="75" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Height (cm)</label>
            <input id="input-height" className="input" type="number"
              value={form.height_cm} onChange={e => update('height_cm', e.target.value)} placeholder="175" />
          </div>
        </div>
        {bmr && (
          <div style={{
            marginTop: '12px',
            padding: '10px 14px',
            background: 'var(--accent-dim)',
            borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <Flame size={14} color="var(--accent)" />
            <span style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 600 }}>
              Estimated BMR: {bmr} kcal/day
            </span>
          </div>
        )}
      </div>

      {/* Goals & Experience */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Target size={16} color="var(--accent)" />
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Goals & Experience</h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Fitness Goal</label>
            <select id="select-goal" className="input" value={form.goal} onChange={e => update('goal', e.target.value)}>
              <option value="">Select goal...</option>
              {GOALS.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Experience Level</label>
            <select id="select-experience" className="input" value={form.experience_level} onChange={e => update('experience_level', e.target.value)}>
              <option value="">Select level...</option>
              {EXPERIENCE.map(e => <option key={e} value={e}>{e.charAt(0).toUpperCase() + e.slice(1)}</option>)}
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Daily Calorie Target (kcal)</label>
            <input id="input-calories" className="input" type="number"
              value={form.daily_calorie_target} onChange={e => update('daily_calorie_target', e.target.value)}
              placeholder="e.g. 2500" />
          </div>
        </div>
      </div>

      {/* Diet & Restrictions */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Leaf size={16} color="var(--accent)" />
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Diet Preference</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {DIETS.map(d => (
            <button
              key={d} type="button"
              id={`diet-${d}`}
              onClick={() => update('diet_preference', form.diet_preference === d ? '' : d)}
              style={{
                padding: '10px',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${form.diet_preference === d ? 'var(--accent)' : 'var(--color-border)'}`,
                background: form.diet_preference === d ? 'var(--accent-dim)' : 'var(--color-surface)',
                color: form.diet_preference === d ? 'var(--accent)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: form.diet_preference === d ? 600 : 400,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {d === 'non-veg' ? '🍗 Non-Veg' : d === 'vegetarian' ? '🥗 Vegetarian' : d === 'vegan' ? '🌱 Vegan' : '🥑 Keto'}
            </button>
          ))}
        </div>
      </div>

      {/* Injuries */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <AlertCircle size={16} color="var(--color-warning)" />
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Injuries / Limitations</h3>
        </div>
        <textarea id="input-injuries" className="input"
          rows={3}
          value={form.injuries}
          onChange={e => update('injuries', e.target.value)}
          placeholder="e.g. Lower back pain, knee injury — FitCopilot will tailor advice accordingly"
          style={{ resize: 'vertical' }}
        />
      </div>

      <button id="btn-save-profile" type="submit" className="btn btn-primary" disabled={isLoading} style={{ alignSelf: 'flex-start', gap: '8px' }}>
        {isLoading ? <div className="spinner" /> : <Save size={15} />}
        {isLoading ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  )
}
