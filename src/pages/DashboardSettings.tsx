import { useAuth } from '../context/AuthContext'
import { Wallet, Mail, Shield, User, Unlink, Building2, Landmark, CreditCard } from 'lucide-react'

const BANK_ICON_MAP: Record<string, React.ElementType> = {
  Monzo: CreditCard,
  Starling: Landmark,
  Barclays: Building2,
  HSBC: Building2,
  Lloyds: Building2,
  Nationwide: Building2,
  NatWest: Building2,
  Revolut: CreditCard,
}

export default function DashboardSettings() {
  const { user, banks, emailAccount, disconnectBank, disconnectEmail } = useAuth()

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.4rem, 4vw, 2rem)', color: '#FFFFFF', fontWeight: 400, margin: '0 0 24px 0' }}>Settings</h2>

      <Section title="Profile" icon={User}>
        <div className="settings-form" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div><label style={labelStyle}>Name</label><div style={valueBoxStyle}>{user?.name}</div></div>
          <div><label style={labelStyle}>Email</label><div style={valueBoxStyle}>{user?.email}</div></div>
        </div>
      </Section>

      <Section title="Connected Banks" icon={Wallet}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {banks.map((bank) => {
            const IconComp = (BANK_ICON_MAP[bank.provider] || Building2) as React.ElementType<{ size?: number; color?: string }>
            return (
              <div key={bank.id} className="bank-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: '#111111', borderRadius: '10px', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,216,160,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconComp size={18} color="#00D8A0" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#FFFFFF', margin: '0 0 2px 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bank.name}</p>
                    <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', margin: 0 }}>{bank.sortCode} / {bank.accountNumber}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '14px', color: '#00D8A0', fontWeight: 600 }}>£{bank.balance.toLocaleString()}</span>
                  <button onClick={() => disconnectBank(bank.id)} style={{ background: 'none', border: 'none', color: '#555555', cursor: 'pointer', padding: '6px', display: 'flex', transition: 'color 0.2s', flexShrink: 0 }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FF6B35')} onMouseLeave={(e) => (e.currentTarget.style.color = '#555555')} title="Disconnect">
                    <Unlink size={16} />
                  </button>
                </div>
              </div>
            )
          })}
          {banks.length === 0 && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#555555', textAlign: 'center', padding: '20px' }}>No banks connected.</p>}
        </div>
      </Section>

      <Section title="Email Connection" icon={Mail}>
        {emailAccount?.connected ? (
          <div className="email-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: '#111111', borderRadius: '10px', gap: '10px' }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#FFFFFF', margin: '0 0 2px 0', overflow: 'hidden', textOverflow: 'ellipsis' }}>{emailAccount.email}</p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#00D8A0', margin: 0, textTransform: 'uppercase' }}>{emailAccount.provider} — Connected</p>
            </div>
            <button onClick={() => disconnectEmail()} style={{ background: 'none', border: 'none', color: '#555555', cursor: 'pointer', padding: '6px', display: 'flex', transition: 'color 0.2s', flexShrink: 0 }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FF6B35')} onMouseLeave={(e) => (e.currentTarget.style.color = '#555555')}>
              <Unlink size={16} />
            </button>
          </div>
        ) : (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#555555', textAlign: 'center', padding: '20px' }}>No email connected. You can connect one from the onboarding flow.</p>
        )}
      </Section>

      <Section title="Security" icon={Shield}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="security-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #1A1A1A', gap: '12px' }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#E0E0E0', margin: '0 0 2px 0' }}>Encryption</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#555555', margin: 0 }}>AES-256 at rest, TLS 1.3 in transit</p>
            </div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#00D8A0', background: 'rgba(0,216,160,0.1)', padding: '4px 10px', borderRadius: '6px', flexShrink: 0 }}>Active</span>
          </div>
          <div className="security-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', gap: '12px' }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#E0E0E0', margin: '0 0 2px 0' }}>Open Banking</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#555555', margin: 0 }}>FCA registered, read-only access</p>
            </div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#00D8A0', background: 'rgba(0,216,160,0.1)', padding: '4px 10px', borderRadius: '6px', flexShrink: 0 }}>Active</span>
          </div>
        </div>
      </Section>

      <style>{`
        @media (max-width: 768px) {
          .bank-row { flex-wrap: wrap; }
          .bank-row > div:first-child { width: 100%; }
          .email-row { flex-wrap: wrap; }
          .security-row { flex-wrap: wrap; }
          .settings-form { gap: 12px !important; }
        }
      `}</style>
    </div>
  )
}

function Section({ title, icon: IconComp, children }: { title: string; icon: React.ElementType<{ size?: number; color?: string }>; children: React.ReactNode }) {
  return (
    <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '14px', padding: 'clamp(16px, 3vw, 24px)', marginBottom: '20px' }}>
      <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 600, color: '#FFFFFF', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <IconComp size={18} color="#00D8A0" />{title}
      </h3>
      {children}
    </div>
  )
}

const labelStyle = { display: 'block', fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#555555', textTransform: 'uppercase' as const, letterSpacing: '2px', marginBottom: '8px' }
const valueBoxStyle = { background: '#111111', border: '1px solid #2A2A2A', borderRadius: '10px', padding: '12px 16px', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis' }
