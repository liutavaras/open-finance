import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { Send, Check, Loader2, Sparkles } from 'lucide-react'

const PLACEHOLDERS = [
  "Alert me if my salary is late...",
  "Notify me when rent exceeds 40% of income...",
  "Chase invoices not paid within 14 days...",
  "Flag duplicate subscriptions...",
]

export default function AgentBuilder() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [phase, setPhase] = useState<'idle' | 'focused' | 'deploying' | 'active'>('idle')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => { setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length) }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (phase === 'deploying') {
      let p = 0
      const interval = setInterval(() => {
        p += 2
        setProgress(p)
        if (p >= 100) { clearInterval(interval); setTimeout(() => setPhase('active'), 400) }
      }, 30)
      return () => clearInterval(interval)
    }
  }, [phase])

  const handleSubmit = () => {
    if (!input.trim() || phase !== 'focused') return
    if (!isAuthenticated) { navigate('/auth'); return }
    setPhase('deploying')
    setProgress(0)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Enter') handleSubmit() }

  const handleReset = () => { setInput(''); setPhase('idle'); setProgress(0) }

  const handleFocus = () => {
    if (!isAuthenticated) { navigate('/auth'); return }
    setPhase('focused')
  }

  return (
    <section id="builder" style={{ position: 'relative', zIndex: 2, background: '#050505', padding: 'clamp(60px, 8vw, 120px) clamp(16px, 5vw, 10vw)', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 60px)', maxWidth: '600px' }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 16px 0' }}>Build your own agent</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(12px, 1.5vw, 14px)', color: '#9A9A9A', maxWidth: '500px', margin: '0 auto', lineHeight: 1.6 }}>Type a natural language prompt. The platform turns it into a scheduled agent that runs in the background.</p>
      </div>

      <div className="builder-card" style={{ width: '100%', maxWidth: '800px', background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(10px)', border: phase === 'active' ? '1px solid #00D8A0' : '1px solid #2A2A2A', borderRadius: '12px', padding: phase === 'focused' || phase === 'deploying' ? 'clamp(20px, 3vw, 32px)' : 'clamp(16px, 2.5vw, 24px)', transition: 'all 0.4s ease', minHeight: phase === 'focused' ? '200px' : '80px', position: 'relative', overflow: 'hidden' }}>
        {phase === 'idle' || phase === 'focused' ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Sparkles size={18} color="#00D8A0" />
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onFocus={handleFocus} onBlur={() => { if (!input.trim()) setPhase('idle') }} onKeyDown={handleKeyDown} placeholder={PLACEHOLDERS[placeholderIndex]} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px, 1.5vw, 16px)', color: '#FFFFFF', padding: '8px 0', minWidth: 0 }} />
              <button onClick={handleSubmit} disabled={!input.trim()} style={{ background: input.trim() ? '#00D8A0' : 'transparent', border: input.trim() ? 'none' : '1px solid #2A2A2A', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'default', transition: 'all 0.3s ease', opacity: input.trim() ? 1 : 0.5, flexShrink: 0 }}>
                <Send size={16} color={input.trim() ? '#000000' : '#555555'} />
              </button>
            </div>
            {phase === 'focused' && (
              <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #2A2A2A', opacity: 0, animation: 'fadeIn 0.3s ease forwards' }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 16px 0' }}>Agent Configuration</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {['Daily', 'Weekly', 'Monthly', 'Event-triggered'].map((freq) => (
                    <button key={freq} style={{ padding: '8px 16px', borderRadius: '50px', border: '1px solid #2A2A2A', background: 'transparent', color: '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#00D8A0'; e.currentTarget.style.color = '#00D8A0' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#9A9A9A' }}>{freq}</button>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : phase === 'deploying' ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', padding: 'clamp(20px, 4vw, 40px) 0' }}>
            <Loader2 size={32} color="#00D8A0" style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', color: '#FFFFFF', margin: 0 }}>Deploying agent...</p>
            <div style={{ width: '100%', height: '4px', background: '#2A2A2A', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: '#00D8A0', borderRadius: '2px', transition: 'width 0.1s linear' }} />
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', padding: 'clamp(20px, 4vw, 40px) 0' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(0, 216, 160, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={28} color="#00D8A0" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500, color: '#FFFFFF', margin: '0 0 8px 0' }}>Agent Active</p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: '#00D8A0', margin: 0 }}>{input}</p>
            </div>
            <button onClick={handleReset} style={{ padding: '10px 24px', borderRadius: '50px', border: '1px solid #2A2A2A', background: 'transparent', color: '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFFFFF'; e.currentTarget.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#9A9A9A' }}>Build Another</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .builder-card { padding: 16px !important; }
        }
      `}</style>
    </section>
  )
}
