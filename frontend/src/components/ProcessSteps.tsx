export function ProcessSteps({ steps }: { steps: { id: string; title: string; desc: string }[] }) {
  return (
    <div className="process-steps" role="list">
      {steps.map((s, i) => (
        <div key={s.id} className="process-step" role="listitem">
          <div className="step-badge" aria-hidden>
            <span>{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div className="step-body">
            <h4>{s.title}</h4>
            <p className="small">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
