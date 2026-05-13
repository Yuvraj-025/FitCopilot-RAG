import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import PlanCard from '../components/PlanCard'
import { generateWorkoutPlan, generateMealPlan, getUserPlans } from '../api/client'
import { Dumbbell, Utensils, RefreshCw, Plus } from 'lucide-react'

export default function PlansPage() {
  const [plans, setPlans] = useState({ workout_plans: [], meal_plans: [] })
  const [activeTab, setActiveTab] = useState('workout')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('fitcopilot_user') || 'null')

  const fetchPlans = async () => {
    if (!user) return
    setIsLoading(true)
    try {
      const res = await getUserPlans(user.id)
      setPlans(res.data)
    } catch {
      toast.error('Failed to load plans')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { fetchPlans() }, [])

  const handleGenerateWorkout = async () => {
    if (!user) return toast.error('Please set up your profile first')
    setIsGenerating(true)
    try {
      toast.loading('Generating workout plan with AI...', { id: 'gen-workout' })
      await generateWorkoutPlan({ user_id: user.id })
      toast.success('Workout plan generated!', { id: 'gen-workout' })
      await fetchPlans()
    } catch (e) {
      toast.error('Failed to generate plan: ' + (e.response?.data?.detail || e.message), { id: 'gen-workout' })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateMeal = async () => {
    if (!user) return toast.error('Please set up your profile first')
    setIsGenerating(true)
    try {
      toast.loading('Generating meal plan with AI...', { id: 'gen-meal' })
      await generateMealPlan({ user_id: user.id })
      toast.success('Meal plan generated!', { id: 'gen-meal' })
      await fetchPlans()
    } catch (e) {
      toast.error('Failed to generate plan: ' + (e.response?.data?.detail || e.message), { id: 'gen-meal' })
    } finally {
      setIsGenerating(false)
    }
  }

  const tabs = [
    { key: 'workout', label: 'Workout Plans', icon: Dumbbell, count: plans.workout_plans.length },
    { key: 'meal', label: 'Meal Plans', icon: Utensils, count: plans.meal_plans.length },
  ]

  const currentPlans = activeTab === 'workout' ? plans.workout_plans : plans.meal_plans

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
        <div>
          <h1 style={{ fontSize: '16px', fontWeight: 700 }}>My Plans</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>
            AI-generated workout and nutrition plans
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button id="btn-gen-workout" className="btn btn-ghost" onClick={handleGenerateWorkout} disabled={isGenerating} style={{ fontSize: '13px', padding: '8px 14px' }}>
            <Plus size={14} /> New Workout
          </button>
          <button id="btn-gen-meal" className="btn btn-primary" onClick={handleGenerateMeal} disabled={isGenerating} style={{ fontSize: '13px', padding: '8px 14px' }}>
            <Plus size={14} /> New Meal Plan
          </button>
          <button className="btn-icon" onClick={fetchPlans} title="Refresh">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-bg-secondary)',
        padding: '0 20px',
      }}>
        {tabs.map(({ key, label, icon: Icon, count }) => (
          <button
            key={key}
            id={`tab-${key}`}
            onClick={() => setActiveTab(key)}
            style={{
              padding: '12px 16px',
              border: 'none',
              borderBottom: `2px solid ${activeTab === key ? 'var(--accent)' : 'transparent'}`,
              background: 'transparent',
              color: activeTab === key ? 'var(--accent)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              fontWeight: activeTab === key ? 600 : 400,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
              transition: 'all var(--transition-fast)',
            }}
          >
            <Icon size={14} /> {label}
            {count > 0 && (
              <span className="badge badge-accent" style={{ fontSize: '10px', padding: '1px 7px' }}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
            <div className="spinner" style={{ width: '32px', height: '32px' }} />
          </div>
        ) : currentPlans.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>
              {activeTab === 'workout' ? '🏋️' : '🥗'}
            </div>
            <p style={{ fontSize: '14px', marginBottom: '16px' }}>
              No {activeTab} plans yet. Generate one with AI!
            </p>
            <button
              className="btn btn-primary"
              onClick={activeTab === 'workout' ? handleGenerateWorkout : handleGenerateMeal}
              disabled={isGenerating}
            >
              <Plus size={14} />
              Generate {activeTab === 'workout' ? 'Workout' : 'Meal'} Plan
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px' }}>
            {currentPlans.map((plan) => (
              <PlanCard key={plan.id} type={activeTab} plan={plan} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
