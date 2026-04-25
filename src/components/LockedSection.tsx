import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { Lock, ArrowRight, Sparkles } from 'lucide-react'

interface LockedSectionProps {
  children: React.ReactNode
  title: string
  description: string
  sectionId: string
}

export default function LockedSection({ children, title, description, sectionId }: LockedSectionProps) {
  const { isAuthenticated, isOnboarded, banks } = useAuth()
  const navigate = useNavigate()

  const isLocked = !isAuthenticated || !isOnboarded || banks.length === 0

  if (!isLocked) {
    return <>{children}</>
  }

  return (
    <section
      id={sectionId}
      style={{
        position: 'relative',
        zIndex: 2,
        background: '#0A0A0A',
        padding: '100px 10vw',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '500px' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#111111',
            border: '1px solid #2A2A2A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}
        >
          <Lock size={28} color="#555555" />
        </div>
        <h3
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
            color: '#FFFFFF',
            fontWeight: 400,
            margin: '0 0 12px 0',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            color: '#9A9A9A',
            lineHeight: 1.6,
            margin: '0 0 32px 0',
          }}
        >
          {description}
        </p>

        {!isAuthenticated ? (
          <button
            onClick={() => navigate('/auth')}
            style={{
              padding: '14px 28px',
              borderRadius: '50px',
              border: 'none',
              background: '#FFFFFF',
              color: '#000000',
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Sparkles size={16} />
            Get Started
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={() => navigate('/onboarding')}
            style={{
              padding: '14px 28px',
              borderRadius: '50px',
              border: 'none',
              background: '#00D8A0',
              color: '#000000',
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Complete Setup
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </section>
  )
}
