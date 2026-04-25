import { useState, useRef, useEffect } from 'react'
import { Send, User, Bot } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  type?: 'text' | 'chart' | 'alert' | 'insight'
}

const SUGGESTIONS = [
  'How much did I spend last month?',
  'What are my biggest subscriptions?',
  'Should I pay off debt or save?',
  'When is my rent due?',
  'Any unusual transactions?',
]

export default function DashboardChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'assistant', content: "Hello! I'm your Capital OS AI. Ask me anything about your money — spending patterns, upcoming bills, debt strategy, or just a general financial health check.", type: 'text' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const simulateResponse = (userMsg: string) => {
    setIsTyping(true)
    setTimeout(() => {
      const lower = userMsg.toLowerCase()
      let response: Message
      if (lower.includes('spend') || lower.includes('month')) {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'You spent £2,840 this month. Your top categories:\n• Housing: £1,200\n• Food & Dining: £480\n• Transport: £320\n• Subscriptions: £86\n• Shopping: £754\n\nThat\'s 12% less than last month. Good work!', type: 'chart' }
      } else if (lower.includes('subscription')) {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'You have 9 active subscriptions totalling £86/month:\n• Netflix: £12.99 (price went up last week)\n• Spotify: £10.99\n• Gym: £45.00\n• Adobe: £19.99\n• 5 others: £16.03\n\n⚠️ I noticed you have both Netflix and Amazon Prime — similar content libraries. Consider dropping one to save ~£156/year.', type: 'alert' }
      } else if (lower.includes('debt') || lower.includes('pay')) {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'Your current liabilities:\n• Credit Card: £3,400 @ 24.9% APR\n• Student Loan: £8,000 @ 5.5%\n• Car Finance: £1,000 @ 8.9%\n\nStrategy: Put any extra money toward the credit card first (avalanche method). An extra £150/month would clear it in 22 months and save you £890 in interest.', type: 'insight' }
      } else if (lower.includes('rent') || lower.includes('due')) {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'Your rent of £1,200 is due on the 1st of each month. Based on your current balance (£9,850), you\'re comfortably covered. Next payment is in 6 days.', type: 'text' }
      } else if (lower.includes('unusual') || lower.includes('transaction')) {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'I scanned your recent transactions. One flag:\n\n• £89.99 to "TechStore Ltd" on 18 Apr — 3x your usual electronics spend. Was this expected?\n\nEverything else looks consistent with your spending patterns.', type: 'alert' }
      } else {
        response = { id: `res-${Date.now()}`, role: 'assistant', content: 'Based on your connected accounts, here\'s a quick snapshot:\n\n• Total balance: £9,850\n• Monthly spend trend: Down 12%\n• Active agents: 2 running, 1 paused\n• Upcoming: Rent due in 6 days (£1,200)\n\nWant me to dive deeper into any of these?', type: 'insight' }
      }
      setMessages((prev) => [...prev, response])
      setIsTyping(false)
    }, 1200)
  }

  const handleSend = () => {
    if (!input.trim() || isTyping) return
    setMessages((prev) => [...prev, { id: `msg-${Date.now()}`, role: 'user', content: input }])
    setInput('')
    simulateResponse(input)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <div className="chat-shell" style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '16px' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: msg.role === 'assistant' ? 'rgba(0,216,160,0.15)' : '#2A2A2A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
              {msg.role === 'assistant' ? <Bot size={16} color="#00D8A0" /> : <User size={16} color="#9A9A9A" />}
            </div>
            <div style={{ flex: 1, background: msg.role === 'assistant' ? '#0A0A0A' : '#111111', border: `1px solid ${msg.type === 'alert' ? 'rgba(255,107,53,0.2)' : msg.type === 'insight' ? 'rgba(0,216,160,0.2)' : '#1A1A1A'}`, borderRadius: '12px', padding: '14px 18px', maxWidth: '90%' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px, 2vw, 14px)', color: '#E0E0E0', lineHeight: 1.6, margin: 0, whiteSpace: 'pre-line' }}>{msg.content}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(0,216,160,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Bot size={16} color="#00D8A0" />
            </div>
            <div style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '12px', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D8A0', animation: 'bounce 1.4s infinite 0s' }} />
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D8A0', animation: 'bounce 1.4s infinite 0.2s' }} />
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D8A0', animation: 'bounce 1.4s infinite 0.4s' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="suggestion-row" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => setInput(s)} style={{ padding: '8px 14px', borderRadius: '50px', border: '1px solid #2A2A2A', background: '#111111', color: '#9A9A9A', fontFamily: "'Inter', sans-serif", fontSize: 'clamp(11px, 2vw, 12px)', cursor: 'pointer', transition: 'all 0.2s ease', whiteSpace: 'nowrap', flexShrink: 0 }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#555555'; e.currentTarget.style.color = '#E0E0E0' }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#9A9A9A' }}>{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '12px 16px', background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: '14px' }}>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Ask about your finances..." rows={1} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#FFFFFF', fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px, 2vw, 14px)', resize: 'none', lineHeight: 1.5, maxHeight: '120px', minWidth: 0 }} />
        <button onClick={handleSend} disabled={!input.trim() || isTyping} style={{ width: '36px', height: '36px', borderRadius: '10px', border: 'none', background: input.trim() ? '#00D8A0' : '#2A2A2A', color: input.trim() ? '#000000' : '#555555', cursor: input.trim() ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s ease' }}>
          <Send size={16} />
        </button>
      </div>

      <style>{`
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; } 40% { transform: scale(1); opacity: 1; } }
        @media (max-width: 768px) {
          .chat-shell { height: calc(100vh - 100px) !important; }
          .suggestion-row { flex-wrap: nowrap !important; overflow-x: auto; padding-bottom: 4px; }
        }
      `}</style>
    </div>
  )
}
