export default function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="empty-state">
      {Icon && <span className="feature-icon"><Icon size={22} aria-hidden="true" /></span>}
      <div>
        <p className="empty-title">{title}</p>
        {description && <p className="muted">{description}</p>}
      </div>
      {children}
    </div>
  );
}
