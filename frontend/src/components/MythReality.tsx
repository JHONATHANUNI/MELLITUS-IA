export function MythReality({ items }: { items: { myth: string; reality: string }[] }) {
  return (
    <div className="myth-list">
      {items.map((it, idx) => (
        <div key={idx} className="myth-pair">
          <div className="myth">
            <strong>MITO</strong>
            <p className="small">{it.myth}</p>
          </div>
          <div className="reality">
            <strong>REALIDAD</strong>
            <p className="small">{it.reality}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
