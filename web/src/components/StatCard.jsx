export default function StatCard({ title, value, note, icon: Icon, tone = "blue" }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-icon--${tone}`}><Icon size={20} strokeWidth={1.9} /></div>
      <div className="stat-content">
        <span className="stat-title">{title}</span>
        <strong className="stat-value">{value ?? "—"}</strong>
        <span className="stat-note">{note}</span>
      </div>
    </article>
  );
}
