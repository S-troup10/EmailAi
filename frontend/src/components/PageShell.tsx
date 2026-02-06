import { type ReactNode } from 'react'

type PageShellProps = {
  title: string
  subtitle: string
  children: ReactNode
}

export function PageShell({ title, subtitle, children }: PageShellProps) {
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
