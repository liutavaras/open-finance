import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Check, Loader2, Sparkles, Zap } from 'lucide-react'

const SCHEDULES = [
  { label: 'Hourly', value: 'hourly' },
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'Event-triggered', value: 'event' },
]

const PLACEHOLDERS = [
  "Alert me if my salary is late...",
  "Notify me when rent exceeds 40% of income...",
  "Chase invoices not paid within 14 days...",
  "Flag duplicate subscriptions...",
  "Warn me if my balance drops below £500...",
]

export default function DashboardBuilder() {
  const { addAgent } = useAuth()
  const [input, setInput] = useState('')
  const [name, setName] = useState('')
  const [schedule, setSchedule] = useState('daily')
  const [phase, setPhase] = useState<'idle' | 'building' | 'deployed'>('idle')
  const [progress, setProgress] = useState(0)

  const handleSubmit = () => {
    if (!input.trim()) return
    setPhase('building')
    setProgress(0)
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + 4
      })
    }, 50)
    setTimeout(() => {
      clearInterval(interval)
      addAgent({
        name: name || input.slice(0, 30) + '...',
        description: input,
        category: 'custom',
        status: 'active',
        icon: 'sparkles',
        schedule: SCHEDULES.find((s) => s.value === schedule)?.label || 'Daily',
      })
      setPhase('deployed')
    }, 1500)
  }

  const handleReset = () => { setInput(''); setName(''); setSchedule('daily'); setPhase('idle'); setProgress(0) }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 6px 0' }}>Agent Builder</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', margin: 0 }}>Describe what you want in plain English. We'll turn it into an agent.</p>
      </div>

      {phase === 'idle' && (
        <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '16px', padding: 'clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>What should this agent do?</label>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: '#111111', border: '1px solid #2A2A2A', borderRadius: '12px', padding: '14px 16px' }}>
              <Sparkles size={18} color="#00D8A0" style={{ marginTop: '2px', flexShrink: 0 }} />
              <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={PLACEHOLDERS[0]} rows={3} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: '15px', resize: 'vertical', lineHeight: 1.5, minWidth: 0 }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>Agent Name (optional)</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Salary Watcher" style={{ width: '100%', boxSizing: 'border-box', background: '#111111', border: '1px solid #2A2A2A', borderRadius: '10px', padding: '12px 16px', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: '14px', outline: 'none' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>Run Schedule</label>
            <div className="schedule-row" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {SCHEDULES.map((s) => (
                <button key={s.value} onClick={() => setSchedule(s.value)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid', borderColor: schedule === s.value ? '#00D8A0' : '#2A2A2A', background: schedule === s.value ? 'rgba(0,216,160,0.1)' : 'transparent', color: schedule === s.value ? '#00D8A0' : '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s ease', whiteSpace: 'nowrap' }}>{s.label}</button>
              ))}
            </div>
          </div>
          <button onClick={handleSubmit} disabled={!input.trim()} style={{ width: '100%', padding: '14px', borderRadius: '10px', border: 'none', background: input.trim() ? '#00D8A0' : '#2A2A2A', color: input.trim() ? '#000000' : '#555555', fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 600, cursor: input.trim() ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s ease' }}>
            <Zap size={18} />Build & Deploy Agent
          </button>
        </div>
      )}

      {phase === 'building' && (
        <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '16px', padding: 'clamp(32px, 5vw, 48px) clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(0,216,160,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Loader2 size={28} color="#00D8A0" style={{ animation: 'spin 1s linear infinite' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', color: '#FFFFFF', margin: '0 0 8px 0' }}>Building your agent...</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', margin: 0 }}>Parsing intent • Generating logic • Scheduling runtime</p>
          </div>
          <div style={{ width: '100%', maxWidth: '400px', height: '4px', background: '#1A1A1A', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: '#00D8A0', borderRadius: '2px', transition: 'width 0.1s linear' }} />
          </div>
        </div>
      )}

      {phase === 'deployed' && (
        <div style={{ background: '#0A0A0A', border: '1px solid rgba(0,216,160,0.3)', borderRadius: '16px', padding: 'clamp(32px, 5vw, 48px) clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(0,216,160,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={32} color="#00D8A0" />
          </div>
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 600, color: '#FFFFFF', margin: '0 0 8px 0' }}>Agent Deployed</p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: '#00D8A0', margin: 0 }}>{name || input.slice(0, 40)}</p>
          </div>
          <div className="deployed-btns" style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="/dashboard/agents" style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', background: '#FFFFFF', color: '#000000', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}>View My Agents</a>
            <button onClick={handleReset} style={{ padding: '12px 24px', borderRadius: '10px', border: '1px solid #2A2A2A', background: 'transparent', color: '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', cursor: 'pointer', whiteSpace: 'nowrap' }}>Build Another</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .schedule-row { gap: 6px !important; }
          .schedule-row button { padding: 6px 12px !important; font-size: 12px !important; }
          .deployed-btns { flex-direction: column; width: 100%; }
          .deployed-btns a, .deployed-btns button { width: 100%; justify-content: center; }
        }
      `}</style>
    </div>
  )
}
