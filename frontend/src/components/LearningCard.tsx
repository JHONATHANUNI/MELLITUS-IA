import { Link } from 'react-router-dom'

export function LearningCard({ title, text, to }: { title: string; text: string; to?: string }) {
  return (
    <article className="learning-card">
      <div className="learning-icon" aria-hidden>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="18" height="14" rx="2" stroke="#125EA8" strokeWidth="1.5" fill="white" />
          <path d="M7 8h10" stroke="#125EA8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="learning-body">
        <h4>{title}</h4>
        <p className="small">{text}</p>
        {to && (
          <Link to={to} className="btn ghost" style={{ marginTop: '8px', display: 'inline-block' }}>
            Leer
          </Link>
        )}
      </div>
    </article>
  )
}
