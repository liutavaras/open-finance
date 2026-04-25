import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import AuthPage from './pages/AuthPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardLayout from './components/DashboardLayout'
import DashboardOverview from './pages/DashboardOverview'
import DashboardAgents from './pages/DashboardAgents'
import DashboardBuilder from './pages/DashboardBuilder'
import DashboardChat from './pages/DashboardChat'
import DashboardActivity from './pages/DashboardActivity'
import DashboardSettings from './pages/DashboardSettings'

function AppRoutes() {
  const { isAuthenticated, isOnboarded } = useAuth()

  return (
    <Routes>
      {/* Root: landing for logged-out, dashboard for logged-in + onboarded */}
      <Route
        path="/"
        element={
          isAuthenticated && isOnboarded ? (
            <Navigate to="/dashboard" />
          ) : (
            <Home />
          )
        }
      />

      {/* Auth */}
      <Route
        path="/auth"
        element={
          isAuthenticated ? (
            <Navigate to={isOnboarded ? '/dashboard' : '/onboarding'} />
          ) : (
            <AuthPage />
          )
        }
      />

      {/* Onboarding */}
      <Route
        path="/onboarding"
        element={
          !isAuthenticated ? (
            <Navigate to="/auth" />
          ) : isOnboarded ? (
            <Navigate to="/dashboard" />
          ) : (
            <OnboardingPage />
          )
        }
      />

      {/* Dashboard Portal */}
      <Route
        path="/dashboard"
        element={
          !isAuthenticated ? (
            <Navigate to="/auth" />
          ) : !isOnboarded ? (
            <Navigate to="/onboarding" />
          ) : (
            <DashboardLayout />
          )
        }
      >
        <Route index element={<DashboardOverview />} />
        <Route path="agents" element={<DashboardAgents />} />
        <Route path="builder" element={<DashboardBuilder />} />
        <Route path="chat" element={<DashboardChat />} />
        <Route path="activity" element={<DashboardActivity />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
