import { Link } from 'react-router-dom'

export function CategoryCard({
  title,
  description,
  to,
  color = '#1976D2',
}: {
  title: string
  description: string
  to: string
  color?: string
}) {
  return (
    <article className="category-card" role="link" aria-label={title}>
      <div className="category-icon" aria-hidden style={{ background: `linear-gradient(135deg, ${color}22, ${color}11)` }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" fill="white" />
          <path d="M8 12h8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="category-body">
        <h3>{title}</h3>
        <p className="small">{description}</p>
      </div>

      <div className="category-cta">
        <Link to={to} className="btn outline">
          Ver
        </Link>
      </div>
    </article>
  )
}
