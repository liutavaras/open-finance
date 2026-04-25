import React, { createContext, useContext, useState, useCallback } from 'react'

export interface BankAccount {
  id: string
  name: string
  provider: string
  accountNumber: string
  sortCode: string
  balance: number
  currency: string
  connected: boolean
}

export interface EmailAccount {
  connected: boolean
  email: string
  provider: string
}

export interface Agent {
  id: string
  name: string
  description: string
  category: 'ready-made' | 'custom'
  status: 'active' | 'paused' | 'draft'
  icon: string
  schedule: string
  lastRun: string | null
  createdAt: string
}

export interface ActivityLog {
  id: string
  agentName: string
  type: 'alert' | 'report' | 'action' | 'insight'
  message: string
  timestamp: string
  read: boolean
}

interface AuthContextType {
  isAuthenticated: boolean
  isOnboarded: boolean
  user: { name: string; email: string } | null
  banks: BankAccount[]
  emailAccount: EmailAccount | null
  agents: Agent[]
  activity: ActivityLog[]
  login: (email: string, password: string) => void
  register: (name: string, email: string, password: string) => void
  logout: () => void
  connectBank: (bankId: string, bankName: string) => void
  disconnectBank: (bankId: string) => void
  connectEmail: (email: string, provider: string) => void
  disconnectEmail: () => void
  completeOnboarding: () => void
  toggleAgent: (agentId: string) => void
  addAgent: (agent: Omit<Agent, 'id' | 'createdAt' | 'lastRun'>) => void
  markActivityRead: (id: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEFAULT_AGENTS: Agent[] = [
  {
    id: 'payday-monitor',
    name: 'Payday Monitor',
    description: 'Watches for your salary. Alerts you the moment it\u2019s late.',
    category: 'ready-made',
    status: 'active',
    icon: 'bell',
    schedule: 'Daily at 09:00',
    lastRun: '2 hours ago',
    createdAt: '2026-04-20',
  },
  {
    id: 'debt-optimizer',
    name: 'Debt Optimizer',
    description: 'Maps all liabilities and tells you exactly which pound to pay first.',
    category: 'ready-made',
    status: 'active',
    icon: 'trending-down',
    schedule: 'Weekly on Monday',
    lastRun: '1 day ago',
    createdAt: '2026-04-20',
  },
  {
    id: 'subscription-guardian',
    name: 'Subscription Guardian',
    description: 'Finds duplicate trials, price hikes, and zombie subscriptions.',
    category: 'ready-made',
    status: 'paused',
    icon: 'shield',
    schedule: 'Weekly on Sunday',
    lastRun: '5 days ago',
    createdAt: '2026-04-20',
  },
]

const DEFAULT_ACTIVITY: ActivityLog[] = [
  {
    id: '1',
    agentName: 'Payday Monitor',
    type: 'insight',
    message: 'Salary payment of £3,200 received from ACME Corp. Right on time.',
    timestamp: 'Today, 09:15',
    read: false,
  },
  {
    id: '2',
    agentName: 'Debt Optimizer',
    type: 'report',
    message: 'Weekly debt report: £12,400 total. Credit card is your most expensive debt.',
    timestamp: 'Yesterday, 08:30',
    read: false,
  },
  {
    id: '3',
    agentName: 'Subscription Guardian',
    type: 'alert',
    message: 'Netflix price increased from £10.99 to £12.99. Consider reviewing.',
    timestamp: '3 days ago',
    read: true,
  },
  {
    id: '4',
    agentName: 'System',
    type: 'action',
    message: 'Monzo account connected via Open Banking. Balance: £9,850.',
    timestamp: '5 days ago',
    read: true,
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [banks, setBanks] = useState<BankAccount[]>([])
  const [emailAccount, setEmailAccount] = useState<EmailAccount | null>(null)
  const [agents, setAgents] = useState<Agent[]>([])
  const [activity, setActivity] = useState<ActivityLog[]>([])

  const login = useCallback((email: string, _password: string) => {
    setIsAuthenticated(true)
    setUser({ name: email.split('@')[0], email })
  }, [])

  const register = useCallback((name: string, email: string, _password: string) => {
    setIsAuthenticated(true)
    setUser({ name, email })
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
    setIsOnboarded(false)
    setUser(null)
    setBanks([])
    setEmailAccount(null)
    setAgents([])
    setActivity([])
  }, [])

  const connectBank = useCallback((bankId: string, bankName: string) => {
    const newBank: BankAccount = {
      id: bankId,
      name: `${bankName} Current Account`,
      provider: bankName,
      accountNumber: `****${Math.floor(1000 + Math.random() * 9000)}`,
      sortCode: `${Math.floor(10 + Math.random() * 89)}-${Math.floor(10 + Math.random() * 89)}-${Math.floor(10 + Math.random() * 89)}`,
      balance: Math.floor(500 + Math.random() * 9500),
      currency: 'GBP',
      connected: true,
    }
    setBanks((prev) => [...prev.filter((b) => b.id !== bankId), newBank])
  }, [])

  const disconnectBank = useCallback((bankId: string) => {
    setBanks((prev) => prev.filter((b) => b.id !== bankId))
  }, [])

  const connectEmail = useCallback((email: string, provider: string) => {
    setEmailAccount({ connected: true, email, provider })
  }, [])

  const disconnectEmail = useCallback(() => {
    setEmailAccount(null)
  }, [])

  const completeOnboarding = useCallback(() => {
    setIsOnboarded(true)
    setAgents(DEFAULT_AGENTS)
    setActivity(DEFAULT_ACTIVITY)
  }, [])

  const toggleAgent = useCallback((agentId: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? { ...a, status: a.status === 'active' ? 'paused' : 'active' as Agent['status'] }
          : a
      )
    )
  }, [])

  const addAgent = useCallback((agent: Omit<Agent, 'id' | 'createdAt' | 'lastRun'>) => {
    const newAgent: Agent = {
      ...agent,
      id: `custom-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      lastRun: null,
    }
    setAgents((prev) => [newAgent, ...prev])
    setActivity((prev) => [
      {
        id: `act-${Date.now()}`,
        agentName: agent.name,
        type: 'action',
        message: `Agent "${agent.name}" created and deployed.`,
        timestamp: 'Just now',
        read: false,
      },
      ...prev,
    ])
  }, [])

  const markActivityRead = useCallback((id: string) => {
    setActivity((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)))
  }, [])

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isOnboarded,
        user,
        banks,
        emailAccount,
        agents,
        activity,
        login,
        register,
        logout,
        connectBank,
        disconnectBank,
        connectEmail,
        disconnectEmail,
        completeOnboarding,
        toggleAgent,
        addAgent,
        markActivityRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
