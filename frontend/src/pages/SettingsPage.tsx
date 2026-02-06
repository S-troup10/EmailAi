import { PageShell } from '../components/PageShell'

export function SettingsPage() {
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
