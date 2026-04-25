import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import { gsap } from 'gsap'
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react'

export default function Hero() {
  const navigate = useNavigate()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' })
      .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  }, [])

  const handleScroll = () => {
    document.getElementById('journeys')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero-section" style={{ position: 'relative', zIndex: 1, height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '60px 20px 0' }}>
      <h1 ref={titleRef} className="hero-title" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2.2rem, 8vw, 5rem)', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '2px', color: '#FFFFFF', opacity: 0, margin: 0, lineHeight: 1.1 }}>
        Capital OS
      </h1>
      <p ref={subtitleRef} className="hero-subtitle" style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(11px, 2.5vw, 14px)', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '3px', color: '#9A9A9A', marginTop: '24px', opacity: 0, maxWidth: '90%' }}>
        A programmable financial operating system
      </p>

      <div ref={ctaRef} style={{ opacity: 0, marginTop: '48px' }}>
        <div className="hero-cta-row" style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => navigate('/auth')} style={{ padding: '16px 36px', borderRadius: '50px', background: '#FFFFFF', color: '#000000', border: 'none', fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: 'transform 0.3s ease, background 0.3s ease', whiteSpace: 'nowrap' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)' }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}>
            <Sparkles size={16} />Get Started
          </button>
          <button onClick={handleScroll} style={{ padding: '16px 36px', borderRadius: '50px', background: 'transparent', color: '#9A9A9A', border: '1px solid #2A2A2A', fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s ease', whiteSpace: 'nowrap' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#555555'; e.currentTarget.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#9A9A9A' }}>
            Explore<ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', animation: 'bounce 2s infinite' }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase', letterSpacing: '2px' }}>Scroll</span>
        <ChevronDown size={16} color="#555555" />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        @media (max-width: 768px) {
          .hero-section { padding-top: 80px !important; }
          .hero-title { font-size: clamp(2rem, 12vw, 3.5rem) !important; letter-spacing: 1px !important; }
          .hero-subtitle { font-size: 11px !important; letter-spacing: 2px !important; }
          .hero-cta-row { flex-direction: column !important; width: 100%; }
          .hero-cta-row button { width: 100%; max-width: 280px; justify-content: center; padding: 14px 24px !important; font-size: 13px !important; }
        }
      `}</style>
    </section>
  )
}
