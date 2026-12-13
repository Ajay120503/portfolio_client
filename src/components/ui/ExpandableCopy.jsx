export default function ExpandableCopy({
  text = "",
  limit = 220,
  label = "Read full description",
}) {
  if (!text) return null;
  if (text.length <= limit)
    return <p className="showcase-description">{text}</p>;
  const excerpt = text
    .slice(0, limit)
    .replace(/\s+\S*$/, "")
    .trim();
  return (
    <div className="expandable-copy">
      <p className="showcase-description">{excerpt}…</p>
      <details>
        <summary>{label}</summary>
        <div className="expandable-copy-full">
          <p>{text}</p>
        </div>
      </details>
    </div>
  );
}
