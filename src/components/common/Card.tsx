import type { ReactNode } from 'react'

type CardProps = {
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
}

export function Card({ title, subtitle, actions, children }: CardProps) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h1 className="h1">{title}</h1>
          {subtitle ? <p className="mutedText">{subtitle}</p> : null}
        </div>
        {actions ? <div className="card-actions">{actions}</div> : null}
      </div>
      <div className="card-body">{children}</div>
    </section>
  )
}
