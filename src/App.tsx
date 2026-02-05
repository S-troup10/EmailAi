import { useState, type ReactNode } from 'react'
import './App.css'

type PageId = 'login' | 'dashboard' | 'messages' | 'summary' | 'settings'

type NavItem = {
  id: PageId
  label: string
  description: string
}

const navItems: NavItem[] = [
  { id: 'login', label: 'Login', description: 'Sign in or create account' },
  { id: 'dashboard', label: 'Dashboard', description: 'Pulse and overview' },
  { id: 'messages', label: 'Messages', description: 'Inbox intelligence' },
  { id: 'summary', label: 'Summary', description: 'Daily digest' },
  { id: 'settings', label: 'Settings', description: 'Preferences and access' },
]

function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Clean Minimalism + Subtle AI Futurism</p>
          <h1>{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
        <div className="page-actions">
          <button className="ghost">New Workspace</button>
          <button className="primary">Launch Flow</button>
        </div>
      </div>
      <div className="page-body">{children}</div>
    </section>
  )
}

function LoginPage() {
  return (
    <PageShell title="Welcome back" subtitle="Secure access to your AI-assisted inbox.">
      <div className="login-grid">
        <div className="login-intro">
          <div className="signal">
            <div className="signal-dot" />
            <div>
              <p className="signal-title">Live sync</p>
              <p className="signal-subtitle">2 providers connected</p>
            </div>
          </div>
          <h2>Clarity, without the clutter.</h2>
          <p className="muted">
            Email-AI organizes, summarizes, and surfaces what matters. Keep the flow minimal, while the
            intelligence runs in the background.
          </p>
          <div className="insight-card">
            <div>
              <p className="insight-label">Today</p>
              <p className="insight-value">42 messages triaged</p>
            </div>
            <div className="insight-chip">+12% faster</div>
          </div>
        </div>
        <div className="login-card">
          <div className="tab-row">
            <button className="tab active">Sign in</button>
            <button className="tab">Create account</button>
          </div>
          <div className="oauth-stack">
            <button className="oauth google">Continue with Google</button>
            <button className="oauth microsoft">Continue with Microsoft</button>
            <button className="oauth github">Continue with GitHub</button>
            <button className="oauth apple">Continue with Apple</button>
            <button className="oauth sso">Use other OAuth</button>
          </div>
          <div className="divider">
            <span>or</span>
          </div>
          <form className="form">
            <label>
              Work email
              <input type="email" placeholder="you@company.com" />
            </label>
            <label>
              Password
              <input type="password" placeholder="••••••••" />
            </label>
            <button className="primary full" type="button">
              Continue
            </button>
          </form>
          <p className="fine-print">By continuing, you agree to the minimal terms and privacy policy.</p>
        </div>
      </div>
    </PageShell>
  )
}

function DashboardPage() {
  return (
    <PageShell title="Dashboard" subtitle="A calm command center for focus-driven inbox work.">
      <div className="grid-3">
        <div className="stat-card">
          <p className="stat-label">Focus score</p>
          <p className="stat-value">88</p>
          <p className="stat-foot">Up from yesterday</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Automation rate</p>
          <p className="stat-value">64%</p>
          <p className="stat-foot">18 workflows active</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Time saved</p>
          <p className="stat-value">2h 14m</p>
          <p className="stat-foot">Last 7 days</p>
        </div>
      </div>
      <div className="grid-2">
        <div className="panel">
          <h3>Priority lanes</h3>
          <ul className="list">
            <li>Investor updates · 4 awaiting</li>
            <li>Product feedback · 8 auto-labeled</li>
            <li>Team check-ins · 3 scheduled replies</li>
          </ul>
          <button className="ghost">Review queues</button>
        </div>
        <div className="panel">
          <h3>Automation studio</h3>
          <p className="muted">Craft subtle rules that keep your inbox minimal without missing nuance.</p>
          <div className="pill-row">
            <span className="pill">Summarize daily</span>
            <span className="pill">Route VIP</span>
            <span className="pill">Draft replies</span>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

function MessagesPage() {
  return (
    <PageShell title="Messages" subtitle="A refined stream with AI-surfaced context.">
      <div className="panel">
        <div className="panel-head">
          <h3>Inbox intelligence</h3>
          <div className="chip-row">
            <span className="chip">All</span>
            <span className="chip">Priority</span>
            <span className="chip">Awaiting</span>
            <span className="chip">Scheduled</span>
          </div>
        </div>
        <div className="message-list">
          {[
            'Design review follow-up',
            'Launch partner updates',
            'Team pulse check',
            'Customer insight digest',
          ].map((title) => (
            <div className="message" key={title}>
              <div>
                <p className="message-title">{title}</p>
                <p className="message-subtitle">AI summary: 2 key actions highlighted.</p>
              </div>
              <div className="message-meta">
                <span>8:32 AM</span>
                <span className="tag">AI-drafted</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}

function SummaryPage() {
  return (
    <PageShell title="Summary" subtitle="Your concise daily digest, distilled by AI.">
      <div className="grid-2">
        <div className="panel">
          <h3>Highlights</h3>
          <ul className="list">
            <li>3 replies drafted and queued for approval.</li>
            <li>2 projects escalated for follow-up this week.</li>
            <li>VIP thread flagged for immediate response.</li>
          </ul>
        </div>
        <div className="panel">
          <h3>Sentiment arc</h3>
          <div className="chart">
            <div className="chart-line" />
          </div>
          <p className="muted">Positive tone across 72% of conversations.</p>
        </div>
      </div>
      <div className="panel">
        <h3>Auto-generated summary</h3>
        <p className="muted">
          Most inbound messages revolve around product launch readiness, with a steady cadence of team
          check-ins. High-value threads are stable, with no urgent escalations detected.
        </p>
      </div>
    </PageShell>
  )
}

function SettingsPage() {
  return (
    <PageShell title="Settings" subtitle="Tune the workflow to match your focus style.">
      <div className="grid-2">
        <div className="panel">
          <h3>Profile</h3>
          <div className="profile">
            <div className="avatar">SC</div>
            <div>
              <p className="profile-name">Simone Carter</p>
              <p className="muted">Product Strategy</p>
            </div>
          </div>
          <button className="ghost">Edit profile</button>
        </div>
        <div className="panel">
          <h3>Preferences</h3>
          <div className="toggle-row">
            <span>Morning summary</span>
            <button className="toggle on">
              <span />
            </button>
          </div>
          <div className="toggle-row">
            <span>Auto-draft replies</span>
            <button className="toggle">
              <span />
            </button>
          </div>
          <div className="toggle-row">
            <span>Minimal mode</span>
            <button className="toggle on">
              <span />
            </button>
          </div>
        </div>
      </div>
      <div className="panel">
        <h3>Connected accounts</h3>
        <div className="integration-row">
          <span>Google Workspace</span>
          <button className="ghost">Manage</button>
        </div>
        <div className="integration-row">
          <span>Microsoft 365</span>
          <button className="ghost">Connect</button>
        </div>
        <div className="integration-row">
          <span>Custom OAuth</span>
          <button className="ghost">Add provider</button>
        </div>
      </div>
    </PageShell>
  )
}

function App() {
  const [activePage, setActivePage] = useState<PageId>('login')

  return (
    <div className="app">
      <div className="ambient" aria-hidden />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" />
          <div>
            <p className="brand-name">Email-AI</p>
            <p className="brand-subtitle">Minimal Intelligence Suite</p>
          </div>
        </div>
        <div className="top-actions">
          <button className="ghost">Workspace</button>
          <button className="primary">Upgrade</button>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <p className="sidebar-title">Navigation</p>
          <nav className="nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => setActivePage(item.id)}
              >
                <span>{item.label}</span>
                <span className="nav-desc">{item.description}</span>
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">
            <p className="muted">AI status</p>
            <div className="status">
              <span className="status-dot" />
              <span>Calm + Ready</span>
            </div>
          </div>
        </aside>
        <main className="content">
          {activePage === 'login' && <LoginPage />}
          {activePage === 'dashboard' && <DashboardPage />}
          {activePage === 'messages' && <MessagesPage />}
          {activePage === 'summary' && <SummaryPage />}
          {activePage === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  )
}

export default App

