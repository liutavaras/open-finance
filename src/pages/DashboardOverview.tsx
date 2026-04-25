import { useAuth } from '../context/AuthContext'
import { Wallet, TrendingDown, Bell, Sparkles, Activity, Bot, PoundSterling } from 'lucide-react'

export default function DashboardOverview() {
  const { banks, agents, activity, user } = useAuth()
  const totalBalance = banks.reduce((sum, b) => sum + b.balance, 0)
  const activeAgents = agents.filter((a) => a.status === 'active').length
  const unreadActivity = activity.filter((a) => !a.read).length
  const recentActivity = activity.slice(0, 5)

  const quickActions = [
    { label: 'Build Agent', icon: Sparkles, color: '#00D8A0', path: '/dashboard/builder' },
    { label: 'View Agents', icon: Bot, color: '#9A9A9A', path: '/dashboard/agents' },
    { label: 'Ask AI', icon: Activity, color: '#9A9A9A', path: '/dashboard/chat' },
    { label: 'Activity', icon: Bell, color: unreadActivity > 0 ? '#FF6B35' : '#9A9A9A', path: '/dashboard/activity' },
  ]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.4rem, 4vw, 2.2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 6px 0' }}>
          Good morning, {user?.name}
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', margin: 0 }}>Here's what's happening with your money today.</p>
      </div>

      {/* Stats row */}
      <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
        <StatCard label="Total Balance" value={`£${totalBalance.toLocaleString()}`} sub={`${banks.length} account${banks.length !== 1 ? 's' : ''}`} icon={PoundSterling} color="#00D8A0" />
        <StatCard label="Active Agents" value={String(activeAgents)} sub={`of ${agents.length} total`} icon={Bot} color="#00D8A0" />
        <StatCard label="Unread Alerts" value={String(unreadActivity)} sub={unreadActivity > 0 ? 'Needs attention' : 'All caught up'} icon={Bell} color={unreadActivity > 0 ? '#FF6B35' : '#9A9A9A'} />
        <StatCard label="Monthly Spend" value="£2,840" sub="-12% vs last month" icon={TrendingDown} color="#00D8A0" />
      </div>

      {/* Quick actions */}
      <div className="actions-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '28px' }}>
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <a key={action.label} href={action.path} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '20px 16px', background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '12px', textDecoration: 'none', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.transform = 'translateY(-2px)' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1A1A1A'; e.currentTarget.style.transform = 'translateY(0)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${action.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color={action.color} />
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#E0E0E0', fontWeight: 500 }}>{action.label}</span>
            </a>
          )
        })}
      </div>

      {/* Two-column: Banks + Recent Activity */}
      <div className="overview-columns" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Banks */}
        <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '14px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 600, color: '#FFFFFF', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Wallet size={18} color="#00D8A0" />Connected Banks</h3>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#00D8A0', background: 'rgba(0,216,160,0.1)', padding: '4px 10px', borderRadius: '6px' }}>{banks.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {banks.map((bank) => (
              <div key={bank.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: '#111111', borderRadius: '10px' }}>
                <div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#FFFFFF', margin: '0 0 4px 0', fontWeight: 500 }}>{bank.name}</p>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', margin: 0 }}>{bank.sortCode} / {bank.accountNumber}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '15px', color: '#00D8A0', margin: '0 0 2px 0', fontWeight: 600 }}>£{bank.balance.toLocaleString()}</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#555555', margin: 0 }}>Available</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '14px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 600, color: '#FFFFFF', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={18} color="#00D8A0" />Recent Activity</h3>
            <a href="/dashboard/activity" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9A9A9A', textDecoration: 'none' }}>View all</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentActivity.length === 0 ? (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#555555', textAlign: 'center', padding: '20px' }}>No recent activity yet.</p>
            ) : (
              recentActivity.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '12px', padding: '12px', borderRadius: '10px', background: item.read ? 'transparent' : 'rgba(0,216,160,0.04)', border: `1px solid ${item.read ? 'transparent' : 'rgba(0,216,160,0.1)'}` }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.read ? '#555555' : '#00D8A0', marginTop: '6px', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#E0E0E0', margin: '0 0 4px 0', lineHeight: 1.4 }}>{item.message}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', color: '#555555', textTransform: 'uppercase' }}>{item.agentName}</span>
                      <span style={{ color: '#555555', fontSize: '10px' }}>•</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#555555' }}>{item.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
          .actions-row { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
          .overview-columns { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function StatCard({ label, value, sub, icon: IconEl, color }: { label: string; value: string; sub: string; icon: React.ComponentType<any>; color: string }) {
  return (
    <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '14px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9A9A9A' }}>{label}</span>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconEl size={16} color={color} />
        </div>
      </div>
      <div>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#FFFFFF', margin: '0 0 4px 0', fontWeight: 600 }}>{value}</p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#555555', margin: 0 }}>{sub}</p>
      </div>
    </div>
  )
}
