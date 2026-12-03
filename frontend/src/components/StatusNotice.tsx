type StatusNoticeProps = {
  status: 'Prototipo' | 'En desarrollo'
  children: string
}

export function StatusNotice({ status, children }: StatusNoticeProps) {
  return (
    <div className="status-note" role="status">
      <strong>{status}</strong>
      <span>{children}</span>
    </div>
  )
}