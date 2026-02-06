import { PageShell } from '../components/PageShell'

export function SummaryPage() {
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
