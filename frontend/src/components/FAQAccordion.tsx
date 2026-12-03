export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((it, idx) => (
        <details key={idx} style={{ marginBottom: '0.5rem' }}>
          <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{it.q}</summary>
          <div style={{ marginTop: '0.5rem' }}>{it.a}</div>
        </details>
      ))}
    </div>
  )
}
