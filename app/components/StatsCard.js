export default function StatsCard({ icon, label, value, bgColor }) {
  return (
    <div className="stats-card">
      <div className="stats-icon" style={{ backgroundColor: bgColor }}>
        {icon}
      </div>
      <div className="stats-info">
        <p className="stats-label">{label}</p>
        <h2 className="stats-value">{value}</h2>
      </div>
    </div>
  )
}
