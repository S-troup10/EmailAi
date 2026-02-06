import { useEffect, useState } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import logoTemp from './assets/logo-temp.svg'
import { RequireAuth } from './components/RequireAuth'
import { LoginPage, type AuthPayload, type LoginMode } from './components/LoginPage'
import { navItems } from './data/navigation'
import { DashboardPage } from './pages/DashboardPage'
import { MessagesPage } from './pages/MessagesPage'
import { SettingsPage } from './pages/SettingsPage'
import { SummaryPage } from './pages/SummaryPage'
import { supabase } from './lib/supabaseClient'
import type { Session } from '@supabase/supabase-js'

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [loginMode, setLoginMode] = useState<LoginMode>('signin')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    let isMounted = true

    const syncSession = async () => {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
      const accessToken = hashParams.get('access_token')
      const refreshToken = hashParams.get('refresh_token')

      if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        })
        if (error) {
          console.error('Supabase session set failed', error)
        }
        window.history.replaceState({}, document.title, window.location.pathname + window.location.search)
      }

      const searchParams = new URLSearchParams(window.location.search)
      const tokenHash =
        searchParams.get('token_hash') ||
        searchParams.get('token') ||
        searchParams.get('confirmation_token')
      const type = searchParams.get('type') || 'signup'
      if (tokenHash) {
        const { error } = await supabase.auth.verifyOtp({
          type: type as 'signup' | 'invite' | 'magiclink' | 'recovery' | 'email_change' | 'email',
          token_hash: tokenHash,
        })
        if (error) {
          console.error('Supabase otp verification failed', error)
        }
        searchParams.delete('token_hash')
        searchParams.delete('token')
        searchParams.delete('confirmation_token')
        searchParams.delete('type')
      }

      const code = searchParams.get('code')
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (error) {
          console.error('Supabase auth exchange failed', error)
        }
        searchParams.delete('code')
        searchParams.delete('state')
      }

      const nextSearch = searchParams.toString()
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
      window.history.replaceState({}, document.title, nextUrl)

      const { data } = await supabase.auth.getSession()
      if (isMounted) {
        setSession(data.session ?? null)
      }
    }

    syncSession()

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => {
      isMounted = false
      data.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (session && (location.pathname === '/' || location.pathname === '/login')) {
      navigate('/dashboard', { replace: true })
    }
  }, [location.pathname, navigate, session])


  const isAuthed = Boolean(session)
  const displayName =
    session?.user.user_metadata?.full_name ??
    session?.user.user_metadata?.name ??
    session?.user.user_metadata?.first_name ??
    session?.user.email?.split('@')[0] ??
    'User'

  const visibleNavItems = navItems.filter((item) =>
    isAuthed ? item.auth === 'private' : item.auth === 'public',
  )

  const handleAuth = async (payload: AuthPayload, mode: LoginMode) => {
    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
      })
      if (error) {
        return { ok: false, error: error.message }
      }
      return { ok: true }
    }

    const redirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined
    const options: {
      data?: { full_name: string }
      emailRedirectTo?: string
    } = {}

    if (payload.fullName) {
      options.data = { full_name: payload.fullName }
    }
    if (redirectTo) {
      options.emailRedirectTo = redirectTo
    }

    const { error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options,
    })

    if (error) {
      return { ok: false, error: error.message }
    }

    return { ok: true }
  }

  const handleGoogleAuth = async () => {
    const redirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: redirectTo ? { redirectTo } : undefined,
    })
  }

  const handleMicrosoftAuth = async () => {
    const redirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined
    await supabase.auth.signInWithOAuth({
      provider: 'azure',
      options: redirectTo ? { redirectTo } : undefined,
    })
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setLoginMode('signin')
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">
      <div className="ambient" aria-hidden />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <img src={logoTemp} alt="Email-AI logo" />
          </span>
          <div>
            <p className="brand-name">Email-AI</p>
            <p className="brand-subtitle">
              {isAuthed ? displayName : 'Minimal Intelligence Suite'}
            </p>
          </div>
        </div>
        <nav className="top-nav">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `top-nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="top-nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        {isAuthed && (
          <div className="top-actions">
            <button className="ghost" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        )}
      </header>
      <div className="layout">
        <main className="content">
          <Routes>
            <Route
              path="/"
              element={
                <Navigate
                  to={
                    isAuthed
                      ? '/dashboard'
                      : {
                          pathname: '/login',
                          search: location.search,
                          hash: location.hash,
                        }
                  }
                  replace
                />
              }
            />
            <Route
              path="/login"
              element={
                isAuthed ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <LoginPage
                    mode={loginMode}
                    onModeChange={setLoginMode}
                    onAuth={handleAuth}
                    onGoogleAuth={handleGoogleAuth}
                    onMicrosoftAuth={handleMicrosoftAuth}
                  />
                )
              }
            />
            <Route
              path="/dashboard"
              element={
                <RequireAuth isAuthed={isAuthed}>
                  <DashboardPage />
                </RequireAuth>
              }
            />
            <Route
              path="/messages"
              element={
                <RequireAuth isAuthed={isAuthed}>
                  <MessagesPage />
                </RequireAuth>
              }
            />
            <Route
              path="/summary"
              element={
                <RequireAuth isAuthed={isAuthed}>
                  <SummaryPage />
                </RequireAuth>
              }
            />
            <Route
              path="/settings"
              element={
                <RequireAuth isAuthed={isAuthed}>
                  <SettingsPage />
                </RequireAuth>
              }
            />
            <Route path="*" element={<Navigate to={isAuthed ? '/dashboard' : '/login'} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
