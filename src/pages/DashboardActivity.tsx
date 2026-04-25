import { useAuth } from '../context/AuthContext'
import { Bell, FileText, Zap, Lightbulb, Check } from 'lucide-react'

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  alert: { icon: Bell, color: '#FF6B35', bg: 'rgba(255,107,53,0.08)', label: 'Alert' },
  report: { icon: FileText, color: '#00D8A0', bg: 'rgba(0,216,160,0.08)', label: 'Report' },
  action: { icon: Zap, color: '#00D8A0', bg: 'rgba(0,216,160,0.08)', label: 'Action' },
  insight: { icon: Lightbulb, color: '#9A9A9A', bg: 'rgba(154,154,154,0.08)', label: 'Insight' },
}

export default function DashboardActivity() {
  const { activity, markActivityRead } = useAuth()

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 6px 0' }}>Activity</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', margin: 0 }}>{activity.filter((a) => !a.read).length} unread • {activity.length} total</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {activity.map((item) => {
          const config = TYPE_CONFIG[item.type]
          const IconComp = config.icon as React.ElementType<{ size?: number; color?: string }>
          return (
            <div key={item.id} style={{ display: 'flex', gap: '14px', padding: 'clamp(12px, 2.5vw, 18px) clamp(12px, 2.5vw, 20px)', background: item.read ? '#0A0A0A' : 'rgba(0,216,160,0.03)', border: `1px solid ${item.read ? '#1A1A1A' : 'rgba(0,216,160,0.15)'}`, borderRadius: '12px', transition: 'all 0.2s ease' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: config.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <IconComp size={18} color={config.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="activity-tags" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: config.color, background: config.bg, padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{config.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555' }}>{item.agentName}</span>
                </div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px, 2vw, 14px)', color: '#E0E0E0', lineHeight: 1.5, margin: '0 0 8px 0' }}>{item.message}</p>
                <div className="activity-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#555555' }}>{item.timestamp}</span>
                  {!item.read && (
                    <button onClick={() => markActivityRead(item.id)} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '6px', border: 'none', background: 'transparent', color: '#555555', fontFamily: "'Inter', sans-serif", fontSize: '12px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#00D8A0'; e.currentTarget.style.background = 'rgba(0,216,160,0.08)' }} onMouseLeave={(e) => { e.currentTarget.style.color = '#555555'; e.currentTarget.style.background = 'transparent' }}>
                      <Check size={14} />Mark read
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .activity-tags { gap: 6px !important; }
          .activity-footer { flex-direction: column; align-items: flex-start !important; }
        }
      `}</style>
    </div>
  )
}
