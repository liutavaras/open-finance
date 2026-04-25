import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Database, Lock, Cpu, Clock, Brain, Zap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const LAYERS = [
  { number: '01', title: 'Data Connection Layer', description: 'Connects banks, email, invoices, cards, debts and subscriptions through secure Open Banking APIs and IMAP bridges.', icon: Database },
  { number: '02', title: 'Secure Data Vault', description: 'End-to-end encrypted storage for permissions, tokens, user context and financial memory. AES-256 at rest, TLS 1.3 in transit.', icon: Lock },
  { number: '03', title: 'Agent Builder', description: 'Lets users choose from ready-made finance agents or create custom ones using natural language prompts.', icon: Cpu },
  { number: '04', title: 'Agent Runtime', description: 'Runs agents on schedules (daily, weekly, monthly) or event-driven triggers from connected data sources.', icon: Clock },
  { number: '05', title: 'Memory Layer', description: 'Learns financial patterns like payday, rent day, subscription cycles, and normal spending ranges.', icon: Brain },
  { number: '06', title: 'Action Layer', description: 'Sends alerts, drafts emails, creates reports, suggests actions, and initiates payments via connected APIs.', icon: Zap },
]

export default function Architecture() {
  const layerRefs = useRef<HTMLDivElement[]>([])
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    layerRefs.current.forEach((layer) => {
      if (!layer) return
      gsap.fromTo(layer, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, scrollTrigger: { trigger: layer, start: 'top 85%', toggleActions: 'play none none reverse' } })
    })
    if (visualRef.current) {
      gsap.fromTo(visualRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1, scrollTrigger: { trigger: visualRef.current, start: 'top 80%', toggleActions: 'play none none reverse' } })
    }
  }, [])

  return (
    <section id="architecture" style={{ position: 'relative', zIndex: 2, background: '#0A0A0A', padding: 'clamp(60px, 8vw, 100px) clamp(16px, 5vw, 10vw)', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 clamp(40px, 5vw, 80px) 0', lineHeight: 1.2 }}>
          Built like an OS,<br />not an app.
        </h2>

        <div className="arch-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(30px, 5vw, 80px)' }}>
          {/* Layers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 3vw, 40px)' }}>
            {LAYERS.map((layer, index) => {
              const Icon = layer.icon
              return (
                <div key={layer.number} ref={(el) => { if (el) layerRefs.current[index] = el }} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', opacity: 0 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: '#00D8A0', paddingTop: '4px', minWidth: '30px', flexShrink: 0 }}>{layer.number}</div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <Icon size={16} color="#9A9A9A" />
                      <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 500, color: '#FFFFFF', margin: 0 }}>{layer.title}</h3>
                    </div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9A9A9A', lineHeight: 1.6, margin: 0 }}>{layer.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Visual */}
          <div ref={visualRef} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0 }}>
            <div className="arch-visual" style={{ width: '100%', maxWidth: '500px', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(0, 216, 160, 0.15), transparent 60%), radial-gradient(circle at 70% 70%, rgba(0, 216, 160, 0.08), transparent 50%)', border: '1px solid #2A2A2A', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: '10%', borderRadius: '50%', border: '1px solid rgba(0, 216, 160, 0.2)', animation: 'pulse-ring 4s ease-in-out infinite' }} />
              <div style={{ position: 'absolute', inset: '20%', borderRadius: '50%', border: '1px solid rgba(0, 216, 160, 0.15)', animation: 'pulse-ring 4s ease-in-out infinite 1s' }} />
              <div style={{ position: 'absolute', inset: '30%', borderRadius: '50%', border: '1px solid rgba(0, 216, 160, 0.1)', animation: 'pulse-ring 4s ease-in-out infinite 2s' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(0, 216, 160, 0.3)', filter: 'blur(20px)', animation: 'pulse-glow 3s ease-in-out infinite' }} />
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{ position: 'absolute', width: '4px', height: '4px', borderRadius: '50%', background: '#00D8A0', top: `${20 + Math.random() * 60}%`, left: `${20 + Math.random() * 60}%`, animation: `float ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.05); opacity: 0.6; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-15px); opacity: 1; }
        }
        @media (max-width: 768px) {
          .arch-grid { grid-template-columns: 1fr !important; }
          .arch-visual { max-width: 280px !important; margin: 0 auto; }
        }
      `}</style>
    </section>
  )
}
