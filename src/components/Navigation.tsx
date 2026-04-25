import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { LogOut, User, Wallet, Mail, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navigation() {
  const { isAuthenticated, user, banks, emailAccount, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  // Don't show nav on auth/onboarding/dashboard pages
  const path = window.location.pathname
  if (path === '/auth' || path === '/onboarding' || path.startsWith('/dashboard')) {
    return null
  }

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '12px clamp(16px, 4vw, 40px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(42, 42, 42, 0.5)',
      }}
    >
      <button
        onClick={() => navigate('/')}
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: '20px',
          color: '#FFFFFF',
          fontWeight: 400,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        Capital OS
      </button>

      {/* Desktop nav */}
      <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {isAuthenticated ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {banks.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    background: 'rgba(0, 216, 160, 0.1)',
                    borderRadius: '20px',
                  }}
                >
                  <Wallet size={14} color="#00D8A0" />
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '11px',
                      color: '#00D8A0',
                    }}
                  >
                    {banks.length} bank{banks.length > 1 ? 's' : ''}
                  </span>
                </div>
              )}
              {emailAccount?.connected && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    background: 'rgba(0, 216, 160, 0.1)',
                    borderRadius: '20px',
                  }}
                >
                  <Mail size={14} color="#00D8A0" />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#00D8A0' }}>Email</span>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#2A2A2A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <User size={16} color="#9A9A9A" />
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#E0E0E0',
                  maxWidth: '120px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {user?.name}
              </span>
              <button
                onClick={() => { logout(); navigate('/') }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', color: '#555555' }}
              >
                <LogOut size={16} />
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => navigate('/auth')}
              className="nav-btn-outline"
              style={{
                padding: '8px 20px',
                borderRadius: '50px',
                border: '1px solid #2A2A2A',
                background: 'transparent',
                color: '#9A9A9A',
                fontFamily: "'Inter', sans-serif",
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/auth', { state: { mode: 'register' } })}
              className="nav-btn-solid"
              style={{
                padding: '8px 20px',
                borderRadius: '50px',
                border: 'none',
                background: '#FFFFFF',
                color: '#000000',
                fontFamily: "'Inter', sans-serif",
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Get Started
            </button>
          </div>
        )}
      </div>

      {/* Mobile menu button */}
      <button
        className="nav-mobile-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'none',
          border: 'none',
          color: '#9A9A9A',
          cursor: 'pointer',
          padding: '6px',
          display: 'none',
        }}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(5, 5, 5, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid #2A2A2A',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {isAuthenticated ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#2A2A2A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={16} color="#9A9A9A" />
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#FFFFFF' }}>{user?.name}</span>
              </div>
              <button
                onClick={() => { logout(); navigate('/'); setMenuOpen(false) }}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid #2A2A2A',
                  background: 'transparent',
                  color: '#9A9A9A',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { navigate('/auth'); setMenuOpen(false) }}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid #2A2A2A',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                Sign In
              </button>
              <button
                onClick={() => { navigate('/auth', { state: { mode: 'register' } }); setMenuOpen(false) }}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#FFFFFF',
                  color: '#000000',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Get Started
              </button>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile-btn { display: none !important; }
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
