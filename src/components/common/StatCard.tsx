type StatCardProps = {
  label: string
  value: string
  hint?: string
}

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="statCard">
      <div className="statCard-label">{label}</div>
      <div className="statCard-value">{value}</div>
      {hint ? <div className="statCard-hint">{hint}</div> : null}
    </div>
  )
}
