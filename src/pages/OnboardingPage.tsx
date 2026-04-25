import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import {
  Building2,
  Mail,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  Wallet,
  Shield,
  Sparkles,
  Link2,
  Unlink,
  ChevronRight,
  Landmark,
  CircleDollarSign,
  CreditCard,
} from 'lucide-react'

const BANKS = [
  { id: 'monzo', name: 'Monzo', color: '#FF4F00', icon: CircleDollarSign },
  { id: 'starling', name: 'Starling', color: '#7433FF', icon: Landmark },
  { id: 'barclays', name: 'Barclays', color: '#00AEEF', icon: Building2 },
  { id: 'hsbc', name: 'HSBC', color: '#DB0011', icon: Building2 },
  { id: 'lloyds', name: 'Lloyds', color: '#006A4D', icon: Building2 },
  { id: 'nationwide', name: 'Nationwide', color: '#002878', icon: Building2 },
  { id: 'natwest', name: 'NatWest', color: '#42145F', icon: Building2 },
  { id: 'revolut', name: 'Revolut', color: '#0DCCDA', icon: CreditCard },
]

const EMAIL_PROVIDERS = [
  { id: 'gmail', name: 'Gmail' },
  { id: 'outlook', name: 'Outlook' },
  { id: 'yahoo', name: 'Yahoo Mail' },
  { id: 'icloud', name: 'iCloud' },
]

type Step = 'welcome' | 'banks' | 'email' | 'review'

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>('welcome')
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [connectingBank, setConnectingBank] = useState(false)
  const [selectedEmailProvider, setSelectedEmailProvider] = useState<string | null>(null)
  const [emailAddress, setEmailAddress] = useState('')
  const [connectingEmail, setConnectingEmail] = useState(false)
  const [skippedEmail, setSkippedEmail] = useState(false)
  const { connectBank, disconnectBank, banks, connectEmail, disconnectEmail, emailAccount, completeOnboarding } = useAuth()
  const navigate = useNavigate()

  const handleBankConnect = (bankId: string, bankName: string) => {
    setSelectedBank(bankId)
    setConnectingBank(true)
    setTimeout(() => {
      connectBank(bankId, bankName)
      setConnectingBank(false)
    }, 2000)
  }

  const handleEmailConnect = () => {
    if (!selectedEmailProvider || !emailAddress) return
    setConnectingEmail(true)
    setTimeout(() => {
      connectEmail(emailAddress, selectedEmailProvider)
      setConnectingEmail(false)
    }, 1500)
  }

  const handleComplete = () => {
    completeOnboarding()
    navigate('/')
  }

  const totalSteps = 4
  const stepIndex = step === 'welcome' ? 0 : step === 'banks' ? 1 : step === 'email' ? 2 : 3

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #2A2A2A',
        }}
      >
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: '20px',
            color: '#FFFFFF',
            fontWeight: 400,
            margin: 0,
          }}
        >
          Capital OS
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px',
              color: '#555555',
            }}
          >
            Step {stepIndex + 1} of {totalSteps}
          </span>
          <div
            style={{
              width: '120px',
              height: '4px',
              background: '#2A2A2A',
              borderRadius: '2px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${((stepIndex + 1) / totalSteps) * 100}%`,
                height: '100%',
                background: '#00D8A0',
                borderRadius: '2px',
                transition: 'width 0.4s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div style={{ width: '100%', maxWidth: '640px' }}>
          {/* WELCOME STEP */}
          {step === 'welcome' && (
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: 'rgba(0, 216, 160, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 32px',
                }}
              >
                <Sparkles size={32} color="#00D8A0" />
              </div>
              <h2
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  color: '#FFFFFF',
                  fontWeight: 400,
                  margin: '0 0 16px 0',
                }}
              >
                Welcome to Capital OS
              </h2>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '15px',
                  color: '#9A9A9A',
                  lineHeight: 1.6,
                  margin: '0 auto 48px',
                  maxWidth: '480px',
                }}
              >
                To power your AI finance agents, we need to securely connect to your financial data. This takes about 2 minutes.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  marginBottom: '48px',
                  maxWidth: '400px',
                  margin: '0 auto 48px',
                }}
              >
                {[
                  { icon: Wallet, text: 'Link your bank accounts via Open Banking' },
                  { icon: Mail, text: 'Optionally connect your email for receipts' },
                  { icon: Shield, text: 'Your data is encrypted end-to-end' },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px 20px',
                      background: '#0A0A0A',
                      border: '1px solid #2A2A2A',
                      borderRadius: '12px',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'rgba(0, 216, 160, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <item.icon size={18} color="#00D8A0" />
                    </div>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        color: '#E0E0E0',
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStep('banks')}
                style={{
                  padding: '14px 32px',
                  borderRadius: '50px',
                  border: 'none',
                  background: '#FFFFFF',
                  color: '#000000',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                Get Started
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* BANKS STEP */}
          {step === 'banks' && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(0, 216, 160, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Landmark size={24} color="#00D8A0" />
                </div>
                <h2
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 'clamp(1.6rem, 2.5vw, 2rem)',
                    color: '#FFFFFF',
                    fontWeight: 400,
                    margin: '0 0 12px 0',
                  }}
                >
                  Connect your bank
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: '#9A9A9A',
                    lineHeight: 1.6,
                    margin: '0 auto',
                    maxWidth: '440px',
                  }}
                >
                  Select your bank to link via secure Open Banking. You can connect multiple accounts.
                </p>
              </div>

              {/* Connected banks list */}
              {banks.length > 0 && (
                <div
                  style={{
                    marginBottom: '24px',
                    padding: '20px',
                    background: 'rgba(0, 216, 160, 0.05)',
                    border: '1px solid rgba(0, 216, 160, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '11px',
                      color: '#00D8A0',
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      margin: '0 0 16px 0',
                    }}
                  >
                    Connected ({banks.length})
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {banks.map((bank) => (
                      <div
                        key={bank.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          background: '#111111',
                          borderRadius: '10px',
                        }}
                      >
                        <div>
                          <p
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '14px',
                              color: '#FFFFFF',
                              margin: '0 0 4px 0',
                            }}
                          >
                            {bank.name}
                          </p>
                          <p
                            style={{
                              fontFamily: "'Space Mono', monospace",
                              fontSize: '11px',
                              color: '#555555',
                              margin: 0,
                            }}
                          >
                            {bank.sortCode} / {bank.accountNumber}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span
                            style={{
                              fontFamily: "'Space Mono', monospace",
                              fontSize: '12px',
                              color: '#00D8A0',
                            }}
                          >
                            £{bank.balance.toLocaleString()}
                          </span>
                          <button
                            onClick={() => disconnectBank(bank.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              padding: '4px',
                              display: 'flex',
                            }}
                          >
                            <Unlink size={16} color="#555555" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bank grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '12px',
                  marginBottom: '32px',
                }}
              >
                {BANKS.map((bank) => {
                  const isConnected = banks.some((b) => b.id === bank.id)
                  const isSelected = selectedBank === bank.id
                  const isConnecting = isSelected && connectingBank
                  return (
                    <button
                      key={bank.id}
                      onClick={() => !isConnected && handleBankConnect(bank.id, bank.name)}
                      disabled={isConnected || connectingBank}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        background: isConnected ? 'rgba(0, 216, 160, 0.08)' : '#111111',
                        border: `1px solid ${isConnected ? '#00D8A0' : '#2A2A2A'}`,
                        borderRadius: '12px',
                        cursor: isConnected || connectingBank ? 'default' : 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'left',
                        opacity: connectingBank && !isSelected ? 0.5 : 1,
                      }}
                    >
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: isConnected ? 'rgba(0, 216, 160, 0.2)' : `${bank.color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {isConnecting ? (
                          <Loader2 size={18} color="#00D8A0" style={{ animation: 'spin 1s linear infinite' }} />
                        ) : isConnected ? (
                          <Check size={18} color="#00D8A0" />
                        ) : (
                          <bank.icon size={18} color={bank.color} />
                        )}
                      </div>
                      <div>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '14px',
                            fontWeight: 500,
                            color: isConnected ? '#00D8A0' : '#FFFFFF',
                            margin: '0 0 2px 0',
                          }}
                        >
                          {bank.name}
                        </p>
                        <p
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: '10px',
                            color: isConnected ? '#00D8A0' : '#555555',
                            margin: 0,
                          }}
                        >
                          {isConnected ? 'Connected' : 'Open Banking'}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  onClick={() => setStep('welcome')}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '10px',
                    border: '1px solid #2A2A2A',
                    background: 'transparent',
                    color: '#9A9A9A',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#555555'
                    e.currentTarget.style.color = '#FFFFFF'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2A2A2A'
                    e.currentTarget.style.color = '#9A9A9A'
                  }}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <button
                  onClick={() => setStep('email')}
                  disabled={banks.length === 0}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10px',
                    border: 'none',
                    background: banks.length > 0 ? '#FFFFFF' : '#2A2A2A',
                    color: banks.length > 0 ? '#000000' : '#555555',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: banks.length > 0 ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Continue
                  <ChevronRight size={16} />
                </button>
              </div>

              {banks.length === 0 && (
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    color: '#555555',
                    textAlign: 'center',
                    marginTop: '16px',
                  }}
                >
                  Connect at least one bank to continue
                </p>
              )}
            </div>
          )}

          {/* EMAIL STEP */}
          {step === 'email' && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(0, 216, 160, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Mail size={24} color="#00D8A0" />
                </div>
                <h2
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 'clamp(1.6rem, 2.5vw, 2rem)',
                    color: '#FFFFFF',
                    fontWeight: 400,
                    margin: '0 0 12px 0',
                  }}
                >
                  Connect your email
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: '#9A9A9A',
                    lineHeight: 1.6,
                    margin: '0 auto',
                    maxWidth: '440px',
                  }}
                >
                  Optional — helps agents find receipts, invoices, and subscription confirmations.
                </p>
              </div>

              {/* Connected email */}
              {emailAccount?.connected && (
                <div
                  style={{
                    marginBottom: '24px',
                    padding: '20px',
                    background: 'rgba(0, 216, 160, 0.05)',
                    border: '1px solid rgba(0, 216, 160, 0.2)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'rgba(0, 216, 160, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={18} color="#00D8A0" />
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '14px',
                          color: '#FFFFFF',
                          margin: '0 0 2px 0',
                        }}
                      >
                        {emailAccount.email}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: '11px',
                          color: '#00D8A0',
                          margin: 0,
                          textTransform: 'uppercase',
                        }}
                      >
                        {emailAccount.provider} — Connected
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => disconnectEmail()}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px',
                    }}
                  >
                    <Unlink size={16} color="#555555" />
                  </button>
                </div>
              )}

              {/* Email provider selection */}
              {!emailAccount?.connected && !skippedEmail && (
                <>
                  <p
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '11px',
                      color: '#555555',
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      margin: '0 0 16px 0',
                    }}
                  >
                    Select Provider
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '12px',
                      marginBottom: '24px',
                    }}
                  >
                    {EMAIL_PROVIDERS.map((provider) => (
                      <button
                        key={provider.id}
                        onClick={() => setSelectedEmailProvider(provider.id)}
                        style={{
                          padding: '16px',
                          background: selectedEmailProvider === provider.id ? '#2A2A2A' : '#111111',
                          border: `1px solid ${selectedEmailProvider === provider.id ? '#555555' : '#2A2A2A'}`,
                          borderRadius: '12px',
                          color: selectedEmailProvider === provider.id ? '#FFFFFF' : '#9A9A9A',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '14px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {provider.name}
                      </button>
                    ))}
                  </div>

                  {selectedEmailProvider && (
                    <div style={{ marginBottom: '24px' }}>
                      <label
                        style={{
                          display: 'block',
                          fontFamily: "'Space Mono', monospace",
                          fontSize: '11px',
                          color: '#555555',
                          textTransform: 'uppercase',
                          letterSpacing: '2px',
                          margin: '0 0 12px 0',
                        }}
                      >
                        Email Address
                      </label>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          background: '#111111',
                          border: '1px solid #2A2A2A',
                          borderRadius: '10px',
                          padding: '14px 16px',
                          marginBottom: '16px',
                        }}
                      >
                        <Mail size={18} color="#555555" />
                        <input
                          type="email"
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="you@gmail.com"
                          style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            color: '#FFFFFF',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '14px',
                          }}
                        />
                      </div>
                      <button
                        onClick={handleEmailConnect}
                        disabled={!emailAddress || connectingEmail}
                        style={{
                          width: '100%',
                          padding: '14px',
                          borderRadius: '10px',
                          border: 'none',
                          background: emailAddress ? '#FFFFFF' : '#2A2A2A',
                          color: emailAddress ? '#000000' : '#555555',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '14px',
                          fontWeight: 600,
                          cursor: emailAddress ? 'pointer' : 'not-allowed',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        {connectingEmail ? (
                          <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                        ) : (
                          <>
                            <Link2 size={18} />
                            Connect Email
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setSkippedEmail(true)
                      setSelectedEmailProvider(null)
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: 'none',
                      border: 'none',
                      color: '#555555',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '13px',
                      cursor: 'pointer',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#9A9A9A')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#555555')}
                  >
                    Skip this step — you can connect email later
                  </button>
                </>
              )}

              {(emailAccount?.connected || skippedEmail) && (
                <div
                  style={{
                    padding: '16px',
                    background: '#111111',
                    border: '1px solid #2A2A2A',
                    borderRadius: '10px',
                    textAlign: 'center',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: skippedEmail ? '#555555' : '#00D8A0',
                      margin: 0,
                    }}
                  >
                    {skippedEmail ? 'Email connection skipped' : 'Email connected successfully'}
                  </p>
                </div>
              )}

              {/* Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '32px' }}>
                <button
                  onClick={() => setStep('banks')}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '10px',
                    border: '1px solid #2A2A2A',
                    background: 'transparent',
                    color: '#9A9A9A',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#555555'
                    e.currentTarget.style.color = '#FFFFFF'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2A2A2A'
                    e.currentTarget.style.color = '#9A9A9A'
                  }}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <button
                  onClick={() => setStep('review')}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#FFFFFF',
                    color: '#000000',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  Review
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* REVIEW STEP */}
          {step === 'review' && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(0, 216, 160, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Shield size={24} color="#00D8A0" />
                </div>
                <h2
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 'clamp(1.6rem, 2.5vw, 2rem)',
                    color: '#FFFFFF',
                    fontWeight: 400,
                    margin: '0 0 12px 0',
                  }}
                >
                  Review your setup
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: '#9A9A9A',
                    lineHeight: 1.6,
                    margin: '0 auto',
                    maxWidth: '440px',
                  }}
                >
                  Here's what you've connected. You can always add more later.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {/* Banks summary */}
                <div
                  style={{
                    padding: '24px',
                    background: '#0A0A0A',
                    border: '1px solid #2A2A2A',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <Wallet size={18} color="#00D8A0" />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#FFFFFF',
                      }}
                    >
                      Bank Accounts
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: '11px',
                        color: '#00D8A0',
                        background: 'rgba(0, 216, 160, 0.1)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                      }}
                    >
                      {banks.length} connected
                    </span>
                  </div>
                  {banks.map((bank) => (
                    <div
                      key={bank.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 0',
                        borderTop: '1px solid #1A1A1A',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '13px',
                          color: '#9A9A9A',
                        }}
                      >
                        {bank.name}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: '12px',
                          color: '#E0E0E0',
                        }}
                      >
                        £{bank.balance.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Email summary */}
                <div
                  style={{
                    padding: '24px',
                    background: '#0A0A0A',
                    border: '1px solid #2A2A2A',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <Mail size={18} color={emailAccount?.connected ? '#00D8A0' : '#555555'} />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#FFFFFF',
                      }}
                    >
                      Email
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: '11px',
                        color: emailAccount?.connected ? '#00D8A0' : '#555555',
                        background: emailAccount?.connected ? 'rgba(0, 216, 160, 0.1)' : 'transparent',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        border: `1px solid ${emailAccount?.connected ? '#00D8A0' : '#2A2A2A'}`,
                      }}
                    >
                      {emailAccount?.connected ? 'Connected' : 'Not connected'}
                    </span>
                  </div>
                  {emailAccount?.connected && (
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '13px',
                        color: '#9A9A9A',
                        margin: '8px 0 0 0',
                      }}
                    >
                      {emailAccount.email}
                    </p>
                  )}
                </div>

                {/* Agent readiness */}
                <div
                  style={{
                    padding: '24px',
                    background: 'rgba(0, 216, 160, 0.05)',
                    border: '1px solid rgba(0, 216, 160, 0.2)',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <Sparkles size={18} color="#00D8A0" />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#00D8A0',
                      }}
                    >
                      Ready to deploy agents
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '13px',
                      color: '#9A9A9A',
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    Your connected data gives our AI agents the context they need to monitor, analyze, and act on your finances.
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  onClick={() => setStep('email')}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '10px',
                    border: '1px solid #2A2A2A',
                    background: 'transparent',
                    color: '#9A9A9A',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#555555'
                    e.currentTarget.style.color = '#FFFFFF'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2A2A2A'
                    e.currentTarget.style.color = '#9A9A9A'
                  }}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <button
                  onClick={handleComplete}
                  style={{
                    padding: '14px 32px',
                    borderRadius: '50px',
                    border: 'none',
                    background: '#00D8A0',
                    color: '#000000',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  Enter Capital OS
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
