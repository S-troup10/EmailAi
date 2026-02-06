import { PageShell } from '../components/PageShell'

export function MessagesPage() {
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
