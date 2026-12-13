import { SkeletonCard } from "./Loader";
export default function CollectionState({ pending, error, empty, onRetry }) {
  if (pending)
    return (
      <div
        className="grid md:grid-cols-3 gap-4"
        role="status"
        aria-label="Loading section"
      >
        {[1, 2, 3].map((n) => (
          <SkeletonCard key={n} />
        ))}
      </div>
    );
  if (error)
    return (
      <div className="collection-state" role="alert">
        <p>This section couldn’t load.</p>
        <button className="btn btn-sm btn-outline" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  return <p className="collection-state">{empty}</p>;
}
