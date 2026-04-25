import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

export default function Footer() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const links = [
    { label: 'Security Whitepaper', href: '#' },
    { label: 'API Documentation', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Open Banking', href: '#' },
    { label: 'Encryption Standards', href: '#' },
    { label: 'Agent SDK', href: '#' },
    { label: 'Status', href: '#' },
  ]

  return (
    <footer id="footer" style={{ position: 'relative', zIndex: 2, background: '#000000', padding: 'clamp(40px, 6vw, 80px) clamp(16px, 5vw, 10vw)', borderTop: '1px solid #2A2A2A' }}>
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'clamp(24px, 4vw, 60px)', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Logo */}
        <div>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '22px', color: '#FFFFFF', fontWeight: 400, margin: '0 0 16px 0' }}>Capital OS</h3>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#555555', lineHeight: 1.6, margin: 0, maxWidth: '300px' }}>A programmable financial operating system powered by AI agents.</p>
          {!isAuthenticated && (
            <button onClick={() => navigate('/auth')} style={{ marginTop: '20px', padding: '10px 24px', borderRadius: '50px', border: '1px solid #2A2A2A', background: 'transparent', color: '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: '13px', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFFFFF'; e.currentTarget.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#9A9A9A' }}>Get Started</button>
          )}
        </div>

        {/* Links */}
        <div className="footer-links" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {links.map((link) => (
            <a key={link.label} href={link.href} style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textDecoration: 'none', transition: 'color 0.3s ease', whiteSpace: 'nowrap' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.currentTarget.style.color = '#555555' }}>{link.label}</a>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 'clamp(32px, 4vw, 60px)', paddingTop: '24px', borderTop: '1px solid #2A2A2A', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', margin: 0 }}>&copy; 2026 Capital OS. All rights reserved.</p>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', margin: 0 }}>FCA Registered. Bank-grade encryption.</p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; text-align: center; }
          .footer-links { grid-template-columns: repeat(2, 1fr) !important; gap: 12px 8px !important; text-align: center; }
        }
      `}</style>
    </footer>
  )
}
