import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Bell, TrendingDown, ShieldCheck, Play, Pause, Plus, Clock, Sparkles, Wrench } from 'lucide-react'

const ICON_MAP: Record<string, React.ElementType> = {
  bell: Bell,
  'trending-down': TrendingDown,
  shield: ShieldCheck,
  sparkles: Sparkles,
  wrench: Wrench,
}

export default function DashboardAgents() {
  const { agents, toggleAgent } = useAuth()
  const [filter, setFilter] = useState<'all' | 'active' | 'ready-made' | 'custom'>('all')

  const filtered = agents.filter((a) => {
    if (filter === 'active') return a.status === 'active'
    if (filter === 'ready-made') return a.category === 'ready-made'
    if (filter === 'custom') return a.category === 'custom'
    return true
  })

  const filters = [
    { key: 'all' as const, label: 'All' },
    { key: 'active' as const, label: 'Active' },
    { key: 'ready-made' as const, label: 'Ready-made' },
    { key: 'custom' as const, label: 'Custom' },
  ]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="agents-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 6px 0' }}>My Agents</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', margin: 0 }}>
            {agents.filter((a) => a.status === 'active').length} active • {agents.length} total
          </p>
        </div>
        <a href="/dashboard/builder" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '50px', background: '#FFFFFF', color: '#000000', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600, textDecoration: 'none', transition: 'opacity 0.2s', whiteSpace: 'nowrap' }} onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')} onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}>
          <Plus size={16} />Build New Agent
        </a>
      </div>

      {/* Filter tabs */}
      <div className="filter-row" style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap', overflowX: 'auto' }}>
        {filters.map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{ padding: '8px 16px', borderRadius: '50px', border: '1px solid', borderColor: filter === f.key ? '#FFFFFF' : '#2A2A2A', background: filter === f.key ? '#FFFFFF' : 'transparent', color: filter === f.key ? '#000000' : '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s ease', whiteSpace: 'nowrap', flexShrink: 0 }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Agent grid */}
      <div className="agent-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {filtered.map((agent) => {
          const IconComp = (ICON_MAP[agent.icon] || Bell) as React.ElementType<{ size?: number; color?: string }>
          const isActive = agent.status === 'active'
          return (
            <div key={agent.id} style={{ background: '#0A0A0A', border: `1px solid ${isActive ? 'rgba(0,216,160,0.2)' : '#1A1A1A'}`, borderRadius: '14px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'all 0.2s ease' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: isActive ? 'rgba(0,216,160,0.12)' : '#111111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IconComp size={22} color={isActive ? '#00D8A0' : '#555555'} />
                </div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', color: agent.category === 'ready-made' ? '#00D8A0' : '#9A9A9A', background: agent.category === 'ready-made' ? 'rgba(0,216,160,0.08)' : '#111111', padding: '4px 10px', borderRadius: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>{agent.category}</span>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#FFFFFF', margin: '0 0 6px 0' }}>{agent.name}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', lineHeight: 1.5, margin: 0 }}>{agent.description}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderTop: '1px solid #1A1A1A', borderBottom: '1px solid #1A1A1A' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={14} color="#555555" />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555' }}>{agent.schedule}</span>
                </div>
                {agent.lastRun && <><span style={{ color: '#555555' }}>•</span><span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#555555' }}>Last run {agent.lastRun}</span></>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button onClick={() => toggleAgent(agent.id)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', border: 'none', background: isActive ? 'rgba(0,216,160,0.12)' : '#111111', color: isActive ? '#00D8A0' : '#555555', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s ease' }}>
                  {isActive ? <Pause size={14} /> : <Play size={14} />}{isActive ? 'Pause' : 'Activate'}
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isActive ? '#00D8A0' : '#555555', animation: isActive ? 'pulse 2s infinite' : 'none' }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: isActive ? '#00D8A0' : '#555555' }}>{isActive ? 'Running' : 'Paused'}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (max-width: 768px) {
          .agents-header { flex-direction: column; align-items: flex-start !important; }
          .agent-grid { grid-template-columns: 1fr !important; }
          .filter-row { flex-wrap: nowrap !important; overflow-x: auto; padding-bottom: 4px; }
        }
      `}</style>
    </div>
  )
}
