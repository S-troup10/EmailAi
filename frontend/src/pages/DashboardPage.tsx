import { PageShell } from '../components/PageShell'

export function DashboardPage() {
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
