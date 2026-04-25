import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bell, TrendingDown, ShieldCheck, Lock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const AGENTS = [
  { id: 'payday', title: 'Payday Monitor', description: 'Watches for your salary. Alerts you the moment it\u2019s late.', detail: 'Learns your payday pattern from transaction history. Checks every morning on the 26th. If no salary appears by 9am, sends an immediate alert with draft dispute email.', icon: Bell, image: '/asset-1.jpg' },
  { id: 'debt', title: 'Debt Optimizer', description: 'Maps all liabilities and tells you exactly which pound to pay first.', detail: 'Connects credit cards, loans, BNPL, and mortgages. Calculates avalanche vs. snowball payoff. Shows interest saved and months reduced with extra payments.', icon: TrendingDown, image: '/asset-2.jpg' },
  { id: 'subscription', title: 'Subscription Guardian', description: 'Finds duplicate trials, price hikes, and zombie subscriptions.', detail: 'Scans recurring transactions across all cards. Detects duplicate services, trial-to-paid conversions, and price increases. Flags unused subscriptions for cancellation.', icon: ShieldCheck, image: '/asset-3.jpg' },
]

export default function UserJourneys() {
  const [hoveredIndex, setHoveredIndex] = useState(-1)
  const [activeMobile, setActiveMobile] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!titleRef.current) return
    gsap.fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: titleRef.current, start: 'top 80%', toggleActions: 'play none none reverse' } })
  }, [])

  const handleActivate = () => {
    if (!isAuthenticated) navigate('/auth')
  }

  return (
    <section id="journeys" ref={sectionRef} style={{ position: 'relative', zIndex: 2, background: '#0A0A0A', padding: 'clamp(60px, 8vw, 100px) clamp(16px, 5vw, 10vw)', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'clamp(32px, 5vw, 60px)' }}>
          <h2 ref={titleRef} style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', color: '#FFFFFF', fontWeight: 400, margin: 0, lineHeight: 1.2 }}>Ready-made agents</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(12px, 1.5vw, 14px)', color: '#9A9A9A', marginTop: '16px', maxWidth: '500px', lineHeight: 1.6 }}>Deploy intelligent finance agents that monitor, analyze, and act on your money automatically.</p>
        </div>

        {/* Desktop accordion */}
        <div className="agent-grid-desktop" style={{ display: 'flex', width: '100%', height: '70vh', minHeight: '500px', gap: '2px' }}>
          {AGENTS.map((agent, index) => {
            const isHovered = hoveredIndex === index
            const hasHover = hoveredIndex !== -1
            const width = isHovered ? '70%' : hasHover ? '15%' : `${100 / 3}%`
            const Icon = agent.icon
            return (
              <div key={agent.id} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(-1)} style={{ position: 'relative', overflow: 'hidden', background: '#111111', border: '1px solid #2A2A2A', borderRadius: '12px', width, transition: 'width 0.6s cubic-bezier(0.2, 0, 0, 1)', cursor: 'pointer', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${agent.image})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.4) grayscale(100%) sepia(100%) hue-rotate(90deg) saturate(300%)', opacity: isHovered ? 0.6 : 0.3, transition: 'opacity 0.4s ease' }} />
                <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '32px' }}>
                  <div style={{ opacity: isHovered ? 1 : 0.7, transform: isHovered ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.4s ease 0.2s' }}>
                    <Icon size={24} color="#00D8A0" style={{ marginBottom: '16px' }} />
                    <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.3rem, 2vw, 2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 12px 0', lineHeight: 1.2 }}>{agent.title}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9A9A9A', lineHeight: 1.6, margin: '0 0 16px 0' }}>{agent.description}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#555555', lineHeight: 1.6, margin: 0, maxWidth: '400px', opacity: isHovered ? 1 : 0, transition: 'opacity 0.4s ease 0.3s' }}>{agent.detail}</p>
                  </div>
                  <div style={{ marginTop: '24px', opacity: isHovered ? 1 : 0, transition: 'opacity 0.3s ease 0.4s' }}>
                    <button onClick={handleActivate} style={{ padding: '10px 24px', borderRadius: '50px', border: '1px solid #FFFFFF', background: 'transparent', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s ease', whiteSpace: 'nowrap' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#FFFFFF'; e.currentTarget.style.color = '#000000' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#FFFFFF' }}>
                      {!isAuthenticated && <Lock size={14} />}{isAuthenticated ? 'Activate Agent' : 'Sign in to Activate'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile stacked cards */}
        <div className="agent-grid-mobile" style={{ display: 'none', flexDirection: 'column', gap: '16px' }}>
          {AGENTS.map((agent, index) => {
            const Icon = agent.icon
            const isActive = activeMobile === index
            return (
              <div key={agent.id} onClick={() => setActiveMobile(index)} style={{ position: 'relative', overflow: 'hidden', background: '#111111', border: `1px solid ${isActive ? 'rgba(0,216,160,0.3)' : '#2A2A2A'}`, borderRadius: '12px', padding: '20px', cursor: 'pointer', transition: 'all 0.3s ease' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${agent.image})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.3) grayscale(100%) sepia(100%) hue-rotate(90deg) saturate(300%)', opacity: 0.4, transition: 'opacity 0.4s ease' }} />
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(0,216,160,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={18} color="#00D8A0" />
                    </div>
                    <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.3rem', color: '#FFFFFF', fontWeight: 400, margin: 0, lineHeight: 1.2 }}>{agent.title}</h3>
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', lineHeight: 1.5, margin: '0 0 8px 0' }}>{agent.description}</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#555555', lineHeight: 1.5, margin: '0 0 14px 0', maxHeight: isActive ? '200px' : '0', overflow: 'hidden', opacity: isActive ? 1 : 0, transition: 'all 0.3s ease' }}>{agent.detail}</p>
                  <button onClick={(e) => { e.stopPropagation(); handleActivate(); }} style={{ padding: '8px 20px', borderRadius: '50px', border: '1px solid #FFFFFF', background: 'transparent', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {!isAuthenticated && <Lock size={14} />}{isAuthenticated ? 'Activate' : 'Sign in to Activate'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .agent-grid-desktop { display: none !important; }
          .agent-grid-mobile { display: flex !important; }
        }
      `}</style>
    </section>
  )
}
