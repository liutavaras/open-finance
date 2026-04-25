import { useState, useEffect } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { LayoutDashboard, Bot, Wrench, MessageSquare, Activity, Settings, LogOut, Menu, X, Bell, User } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { path: '/dashboard/agents', label: 'My Agents', icon: Bot },
  { path: '/dashboard/builder', label: 'Agent Builder', icon: Wrench },
  { path: '/dashboard/chat', label: 'AI Assistant', icon: MessageSquare },
  { path: '/dashboard/activity', label: 'Activity', icon: Activity },
  { path: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { user, logout, activity } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const unreadCount = activity.filter((a) => !a.read).length

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="dash-shell" style={{ display: 'flex', minHeight: '100vh', background: '#000000' }}>
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div className="dash-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 40 }} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className="dash-sidebar" style={{ position: isMobile ? 'fixed' : 'sticky', top: 0, left: 0, width: isMobile ? (sidebarOpen ? '260px' : '0px') : '240px', minWidth: isMobile ? (sidebarOpen ? '260px' : '0px') : '240px', height: '100vh', background: '#050505', borderRight: '1px solid #1A1A1A', zIndex: 50, display: 'flex', flexDirection: 'column', transition: 'width 0.3s ease, min-width 0.3s ease', overflow: 'hidden' }}>
        {/* Logo */}
        <div style={{ padding: '20px', borderBottom: '1px solid #1A1A1A', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#00D8A0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '18px', color: '#000000', fontWeight: 400 }}>C</span>
          </div>
          <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '18px', color: '#FFFFFF', whiteSpace: 'nowrap' }}>Capital OS</span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <NavLink key={item.path} to={item.path} onClick={() => isMobile && setSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 14px', borderRadius: '10px', textDecoration: 'none', transition: 'all 0.2s ease', background: isActive ? '#1A1A1A' : 'transparent', color: isActive ? '#00D8A0' : '#9A9A9A', position: 'relative' }}>
                <Icon size={20} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap' }}>{item.label}</span>
                {item.label === 'Activity' && unreadCount > 0 && (
                  <span style={{ marginLeft: 'auto', background: '#FF6B35', color: '#FFFFFF', fontSize: '11px', fontWeight: 600, padding: '2px 7px', borderRadius: '10px', minWidth: '20px', textAlign: 'center' }}>{unreadCount}</span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* User */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid #1A1A1A', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#2A2A2A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={16} color="#9A9A9A" />
            </div>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#FFFFFF', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', color: '#555555', margin: 0, whiteSpace: 'nowrap' }}>{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '10px', background: 'transparent', border: 'none', color: '#555555', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: '13px', width: '100%', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#111111'; e.currentTarget.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#555555' }}>
            <LogOut size={18} /><span style={{ whiteSpace: 'nowrap' }}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{ position: 'sticky', top: 0, zIndex: 30, padding: '12px 16px', background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #1A1A1A', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isMobile && (
              <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'none', border: 'none', color: '#9A9A9A', cursor: 'pointer', padding: '6px', display: 'flex' }}>
                {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
            <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 500, color: '#FFFFFF', margin: 0 }}>{NAV_ITEMS.find((n) => n.path === location.pathname)?.label || 'Overview'}</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button style={{ position: 'relative', background: 'none', border: 'none', color: '#9A9A9A', cursor: 'pointer', padding: '8px', display: 'flex' }}>
              <Bell size={20} />
              {unreadCount > 0 && <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', borderRadius: '50%', background: '#FF6B35' }} />}
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="dash-main" style={{ flex: 1, padding: 'clamp(12px, 3vw, 24px)', overflowY: 'auto', overflowX: 'hidden' }}>
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dash-main { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}
