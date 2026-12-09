export default function StatCard({ label, value, unit, icon: Icon, tone }) {
  return (
    <article className="panel stat-card">
      <span className={`feature-icon tone-${tone}`}><Icon size={20} aria-hidden="true" /></span>
      <div>
        <h2 className="stat-label">{label}</h2>
        <p className="stat-value">
          {value}{unit && <span> {unit}</span>}
        </p>
      </div>
    </article>
  );
}
