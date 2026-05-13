import { useState } from 'react'
import { Zap, Mail, User, Activity, Dumbbell } from 'lucide-react'

export default function OnboardingModal({ onLogin, isLoading, error }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    onLogin(name.trim(), email.trim())
  }

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      backgroundColor: 'var(--color-bg)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-body)',
      overflow: 'hidden'
    }}>
      {/* Left Side: Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Header Logo for Mobile */}
        <div style={{ position: 'absolute', top: '40px', left: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px', height: '32px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--accent), #009978)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
          }}>
            <Zap size={16} color="#0a0e1a" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '18px' }}>FitCopilot</span>
        </div>

        <div style={{ width: '100%', maxWidth: '380px', animation: 'fade-in-up 0.4s ease' }}>
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)', marginBottom: '12px', fontWeight: 800 }}>
              Welcome back!
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
              Simplify your fitness workflow and boost your health with FitCopilot. Get started for free.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="onboarding-name"
                className="input"
                type="text"
                placeholder="Username"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                style={{ paddingLeft: '44px', height: '52px', borderRadius: '26px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="onboarding-email"
                className="input"
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{ paddingLeft: '44px', height: '52px', borderRadius: '26px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-4px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-muted)'}>
                Forgot Password?
              </span>
            </div>

            {error && (
              <div style={{
                padding: '12px 16px',
                background: 'rgba(252,129,129,0.1)',
                border: '1px solid rgba(252,129,129,0.3)',
                borderRadius: '12px',
                color: 'var(--color-error)',
                fontSize: '13px',
              }}>
                ⚠️ {error}
              </div>
            )}

            <button
              id="btn-get-started"
              type="submit"
              className="btn btn-primary"
              disabled={isLoading || !name.trim() || !email.trim()}
              style={{ width: '100%', height: '52px', borderRadius: '26px', justifyContent: 'center', marginTop: '8px', fontSize: '16px', fontWeight: 600, background: 'var(--text-primary)', color: 'var(--color-bg)', boxShadow: '0 4px 14px rgba(255,255,255,0.1)' }}
            >
              {isLoading ? (
                <div className="spinner" style={{ borderColor: 'rgba(0,0,0,0.2)', borderTopColor: '#0a0e1a' }} />
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', margin: '32px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
            <span style={{ padding: '0 16px', fontSize: '12px', color: 'var(--text-muted)' }}>or continue with</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
          </div>

          {/* Social Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            {['G', 'B', 'f'].map((social, i) => (
              <button key={i} type="button" style={{
                width: '52px', height: '52px', borderRadius: '50%',
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', fontWeight: 'bold', color: 'var(--text-primary)',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'var(--color-surface)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'var(--color-bg)'; e.currentTarget.style.borderColor = 'var(--color-border)'; }}>
                {social}
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Not a member? <span style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}>Register now</span>
          </div>
          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '11px', color: 'var(--text-muted)' }}>
            (Email is used as ID for MVP)
          </div>
        </div>
      </div>

      {/* Right Side: Illustration Container */}
      <div style={{
        flex: 1,
        padding: '20px',
      }} className="illustration-side">
        <div style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(0,212,170,0.15) 0%, rgba(0,212,170,0.02) 100%)',
          borderRadius: '40px',
          border: '1px solid rgba(0,212,170,0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background Glow */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0,212,170,0.2) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

          {/* Main Visual Composition */}
          <div style={{ position: 'relative', width: '340px', height: '340px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Center Circle */}
            <div style={{ width: '220px', height: '220px', borderRadius: '50%', background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, boxShadow: '0 0 40px rgba(0,212,170,0.1)' }}>
              <Zap size={90} color="var(--accent)" strokeWidth={1.5} />
            </div>

            {/* Arcs/Rings */}
            <div style={{ position: 'absolute', width: '280px', height: '280px', borderRadius: '50%', border: '2px dashed rgba(0,212,170,0.3)', animation: 'spin 20s linear infinite' }} />
            <div style={{ position: 'absolute', width: '340px', height: '340px', borderRadius: '50%', border: '1px solid rgba(0,212,170,0.15)', animation: 'spin 30s linear reverse infinite' }} />

            {/* Floating Element 1 (Top Left) */}
            <div style={{ position: 'absolute', top: '20px', left: '0px', width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-surface)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3, boxShadow: 'var(--shadow-md)' }}>
              <Dumbbell size={20} color="var(--accent)" />
            </div>

            {/* Floating Element 2 (Right) */}
            <div style={{ position: 'absolute', top: '120px', right: '-10px', width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-surface)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3, boxShadow: 'var(--shadow-md)' }}>
              <Activity size={18} color="#fc8181" />
            </div>

            {/* Floating Card (Bottom Left) */}
            <div className="glass" style={{
              position: 'absolute',
              bottom: '20px',
              left: '-40px',
              padding: '16px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              zIndex: 4,
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>Workout Plan</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>4 Days/Week</div>
                <div className="badge badge-accent" style={{ marginTop: '8px', fontSize: '10px', padding: '2px 8px' }}>Active</div>
              </div>
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%',
                border: '3px solid var(--accent)', borderTopColor: 'rgba(0,212,170,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: 800, color: 'var(--accent)',
                transform: 'rotate(45deg)'
              }}>
                <span style={{ transform: 'rotate(-45deg)' }}>84%</span>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '40px', marginBottom: '24px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ width: '20px', height: '6px', borderRadius: '3px', background: 'var(--text-primary)' }} />
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
          </div>

          {/* Main Text */}
          <h2 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', textAlign: 'center', maxWidth: '320px', lineHeight: '1.4', fontWeight: 600 }}>
            Make your fitness journey easier and organized with <span style={{ fontWeight: 800 }}>FitCopilot</span>
          </h2>
        </div>
      </div>
    </div>
  )
}
