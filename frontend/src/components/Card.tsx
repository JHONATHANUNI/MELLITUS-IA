import React from 'react'

type Props = {
  title?: string
  description?: string
  image?: string
  icon?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

export function Card({ title, description, image, icon, children, className = '' }: Props) {
  return (
    <section className={`card ${className}`.trim()} role="region" aria-label={title}>
      {icon}
      {image && <img src={image} alt="" style={{ width: '100%', borderRadius: '8px', marginBottom: '0.75rem' }} />}
      {title && <h3>{title}</h3>}
      {description && <p className="small">{description}</p>}
      {children}
    </section>
  )
}
