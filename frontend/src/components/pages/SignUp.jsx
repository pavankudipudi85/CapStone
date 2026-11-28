import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Scale, Mail, Lock, User, ArrowRight, UserPlus, Sparkles, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../../services/api'
import './SignUp.css'

export default function SignUp({ onLogin }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', organization: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const res = await api.signup(form.email, form.password, form.name, form.organization)
      if (res.status === 'success' && res.user) {
        toast.success(`Account created! Welcome, ${res.user.full_name || form.name}`)
        onLogin(res.user)
        navigate('/dashboard')
      } else {
        throw new Error('Signup failed')
      }
    } catch (err) {
      let cleanMsg = err.message || 'Sign up failed. Please try again.'
      try {
        const match = cleanMsg.match(/\{.*\}/)
        if (match) {
          const parsed = JSON.parse(match[0])
          cleanMsg = parsed.detail || cleanMsg
        }
      } catch { /* keep original */ }
      setError(cleanMsg)
      toast.error(cleanMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-left">
          <div className="signup-logo">
            <Scale size={44} />
          </div>
          <h1>
            Evidence-Traceable<br />
            Information Extraction<br />
            Platform
          </h1>
        </div>

        <div className="signup-right">
          <h2>Sign Up</h2>
          <p className="signup-sub">Start analyzing your documents in minutes.</p>

          <form onSubmit={handleSubmit}>
            <label className="signup-field">
              <span>Full Name</span>
              <div className="signup-input">
                <User size={18} />
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
            </label>

            <label className="signup-field">
              <span>Organization</span>
              <div className="signup-input">
                <Sparkles size={18} />
                <input
                  type="text"
                  name="organization"
                  placeholder="Company / University"
                  value={form.organization}
                  onChange={handleChange}
                />
              </div>
            </label>

            <label className="signup-field">
              <span>Email Address</span>
              <div className="signup-input">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </label>

            <label className="signup-field">
              <span>Password</span>
              <div className="signup-input">
                <Lock size={18} />
                <input
                  type="password"
                  name="password"
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
              </div>
            </label>

            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', background: '#fef2f2',
                border: '1px solid #fecaca', borderRadius: 8,
                color: '#dc2626', fontSize: 13, marginBottom: 12,
              }}>
                <AlertCircle size={14} /> {error}
              </div>
            )}

            <button type="submit" className="signup-submit" disabled={loading}>
              {loading ? (
                <span>Creating account...</span>
              ) : (
                <>Create Account <ArrowRight size={16} /></>
              )}
            </button>

            <div className="signup-divider"><span>or</span></div>

            <button
              type="button"
              className="signup-alt"
              onClick={() => navigate('/login')}
              style={{
                width: '100%',
                padding: '0.9rem 1rem',
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: 12,
                fontFamily: 'inherit',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: '#334155',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#4f46e5'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#334155'; }}
            >
              <UserPlus size={18} />
              Already have an account? Log In
            </button>

            <p className="signup-alt" style={{ marginTop: '1rem' }}>
              <Link to="/">← Back to About</Link>
            </p>
          </form>

          <div className="signup-footer">
            ⚡ Powered by Supabase Auth · OpenRouter LLM
          </div>
        </div>
      </div>
    </div>
  )
}

