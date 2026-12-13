export default function AdminPageHeading({
  kicker = "Portfolio workspace",
  title,
  description,
  className = "",
}) {
  return (
    <div className={`admin-heading ${className}`}>
      {kicker && <p className="eyebrow mb-3">{kicker}</p>}
      <h1 className="admin-heading-title">
        {title}
        <span className="text-primary" aria-hidden="true">
          .
        </span>
      </h1>
      {description && (
        <p className="admin-heading-description">{description}</p>
      )}
    </div>
  );
}
