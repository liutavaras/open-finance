import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_LINES = [
  { text: "Your money is scattered across twenty apps.", align: "left" as const },
  { text: "Capital OS connects it all — then gives you AI agents to control it.", align: "center" as const },
  { text: "One secure vault. Infinite automated workflows.", align: "right" as const },
]

function KineticLine({ text, align }: { text: string; align: "left" | "center" | "right" }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const charsRef = useRef<HTMLSpanElement[]>([])
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const finalChars = text.split('')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const charSpans = charsRef.current.filter(Boolean)
    const totalChars = finalChars.length

    charSpans.forEach((span, index) => {
      span.textContent = finalChars[index] === ' ' ? '\u00A0' : finalChars[index]
      span.style.opacity = '1'
    })

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top bottom',
      end: 'center center',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        const position = Math.floor(progress * totalChars)
        charSpans.forEach((span, index) => {
          if (index < position) {
            span.textContent = finalChars[index] === ' ' ? '\u00A0' : finalChars[index]
            span.style.opacity = '1'
          } else if (index === position) {
            span.textContent = chars[Math.floor(Math.random() * chars.length)]
            span.style.opacity = String(0.3 + progress * 0.7)
          } else {
            span.textContent = ''
            span.style.opacity = '0.2'
          }
        })
      },
    })
    return () => { trigger.kill() }
  }, [text])

  const alignStyle = {
    left: { textAlign: 'left' as const, paddingLeft: 'clamp(16px, 10vw, 10vw)' },
    center: { textAlign: 'center' as const },
    right: { textAlign: 'right' as const, paddingRight: 'clamp(16px, 10vw, 10vw)' },
  }

  return (
    <div ref={containerRef} className="manifesto-line" style={{ width: '100%', padding: 'clamp(24px, 5vw, 40px) 0', ...alignStyle[align] }}>
      <p className="manifesto-text" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.3rem, 4vw, 3rem)', color: '#FFFFFF', lineHeight: 1.3, margin: 0, wordBreak: 'break-word', padding: '0 16px' }}>
        {finalChars.map((char, i) => (
          <span key={i} ref={(el) => { if (el) charsRef.current[i] = el }} style={{ display: 'inline', opacity: 0.2, transition: 'opacity 0.05s' }}>
            {char === ' ' ? '\u00A0' : ''}
          </span>
        ))}
      </p>
      <style>{`
        @media (max-width: 768px) {
          .manifesto-line { padding-left: 0 !important; padding-right: 0 !important; text-align: center !important; }
          .manifesto-text { font-size: clamp(1.2rem, 5.5vw, 1.8rem) !important; line-height: 1.35 !important; }
        }
      `}</style>
    </div>
  )
}

export default function Manifesto() {
  return (
    <section id="manifesto" style={{ position: 'relative', zIndex: 2, background: '#050505', padding: 'clamp(60px, 10vw, 120px) 0', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      {MANIFESTO_LINES.map((line, index) => (
        <KineticLine key={index} text={line.text} align={line.align} />
      ))}
    </section>
  )
}
