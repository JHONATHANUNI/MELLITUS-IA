import React from 'react'

export function ContentSection({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="card">
      <h1>{title}</h1>
      {lead && <p className="small">{lead}</p>}
      <div style={{ marginTop: '1rem' }}>{children}</div>
    </section>
  )
}
