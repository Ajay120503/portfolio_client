const Loader = ({ text = "Loading…" }) => (
  <div className="loading-studio" role="status" aria-live="polite">
    <div className="loading-mark" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
    <div className="text-center">
      <p className="eyebrow mb-3">Good things take a moment</p>
      <p className="text-sm text-base-content/65">{text}</p>
    </div>
  </div>
);
export const PageLoader = () => <Loader text="Preparing your experience…" />;
export const SkeletonCard = () => (
  <div
    className="public-card rounded-xl overflow-hidden"
    role="status"
    aria-label="Loading content"
  >
    <div className="skeleton h-48" />
    <div className="p-6 space-y-4">
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-3 rounded" />
      <div className="skeleton h-3 w-4/5 rounded" />
      <div className="skeleton h-8 w-1/3 rounded" />
    </div>
  </div>
);
export const SkeletonText = ({ lines = 3 }) => (
  <div className="space-y-3" role="status" aria-label="Loading content">
    {Array.from({ length: lines }, (_, i) => (
      <div
        key={i}
        className="skeleton h-3 rounded"
        style={{ width: i === lines - 1 ? "80%" : "100%" }}
      />
    ))}
  </div>
);
export default Loader;
