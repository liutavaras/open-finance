import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, Lock, Mail, User, ArrowRight, ArrowLeft, Shield } from 'lucide-react'

export default function AuthPage() {
  const location = useLocation()
  const [mode, setMode] = useState<'login' | 'register'>(location.state?.mode || 'login')
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API delay
    setTimeout(() => {
      if (mode === 'login') {
        login(email, password)
      } else {
        register(name, email, password)
      }
      setIsLoading(false)
      navigate('/onboarding')
    }, 800)
  }

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      {/* Back to home */}
      <button
        type="button"
        onClick={() => navigate('/')}
        className="auth-back-btn"
        style={{
          position: 'absolute',
          top: '24px',
          left: '24px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          background: 'transparent',
          border: '1px solid #2A2A2A',
          borderRadius: '10px',
          color: '#9A9A9A',
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
        }}
      >
        <ArrowLeft size={14} />
        Back to home
      </button>

      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: '32px',
              color: '#FFFFFF',
              fontWeight: 400,
              margin: '0 0 8px 0',
            }}
          >
            Capital OS
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#9A9A9A',
              margin: 0,
            }}
          >
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        {/* Auth Card */}
        <div
          style={{
            background: '#0A0A0A',
            border: '1px solid #2A2A2A',
            borderRadius: '16px',
            padding: '40px',
          }}
        >
          {/* Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0',
              marginBottom: '32px',
              background: '#111111',
              borderRadius: '10px',
              padding: '4px',
            }}
          >
            <button
              onClick={() => setMode('login')}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: mode === 'login' ? '#2A2A2A' : 'transparent',
                color: mode === 'login' ? '#FFFFFF' : '#9A9A9A',
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: mode === 'register' ? '#2A2A2A' : 'transparent',
                color: mode === 'register' ? '#FFFFFF' : '#9A9A9A',
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div style={{ marginBottom: '20px' }}>
                <label
                  style={{
                    display: 'block',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    color: '#9A9A9A',
                    marginBottom: '8px',
                  }}
                >
                  Full Name
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#111111',
                    border: '1px solid #2A2A2A',
                    borderRadius: '10px',
                    padding: '14px 16px',
                  }}
                >
                  <User size={18} color="#555555" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: '#FFFFFF',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                    }}
                  />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#9A9A9A',
                  marginBottom: '8px',
                }}
              >
                Email Address
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#111111',
                  border: '1px solid #2A2A2A',
                  borderRadius: '10px',
                  padding: '14px 16px',
                }}
              >
                <Mail size={18} color="#555555" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#FFFFFF',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#9A9A9A',
                  marginBottom: '8px',
                }}
              >
                Password
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#111111',
                  border: '1px solid #2A2A2A',
                  borderRadius: '10px',
                  padding: '14px 16px',
                }}
              >
                <Lock size={18} color="#555555" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#FFFFFF',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                  }}
                >
                  {showPassword ? <EyeOff size={18} color="#555555" /> : <Eye size={18} color="#555555" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: 'none',
                background: '#FFFFFF',
                color: '#000000',
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 600,
                cursor: isLoading ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'opacity 0.3s ease',
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? (
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '2px solid #000000',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Security note */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '24px',
              paddingTop: '24px',
              borderTop: '1px solid #2A2A2A',
            }}
          >
            <Shield size={14} color="#555555" />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '11px',
                color: '#555555',
              }}
            >
              Bank-grade AES-256 encryption
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .auth-back-btn:hover {
          color: #FFFFFF;
          border-color: #3A3A3A;
          background: #0A0A0A;
        }
      `}</style>
    </div>
  )
}
