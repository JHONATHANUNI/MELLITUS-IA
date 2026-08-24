export function SourceReference({ sources }: { sources: string[] }) {
  return (
    <div style={{ marginTop: '1rem' }}>
      <h4>Fuentes y referencias</h4>
      <ul>
        {sources.map((s, i) => (
          <li key={i} className="small">
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}
