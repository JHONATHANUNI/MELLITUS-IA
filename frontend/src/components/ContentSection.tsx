import React from 'react'

export function ContentSection({
  title,
  lead,
  children,
  headingLevel = 2,
}: {
  title: string
  lead?: string
  children?: React.ReactNode
  headingLevel?: 1 | 2
}) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <section className="content-section">
      <Heading>{title}</Heading>
      {lead && <p className="small">{lead}</p>}
      <div style={{ marginTop: '1rem' }}>{children}</div>
    </section>
  )
}
