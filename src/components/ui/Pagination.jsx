import { useEffect } from "react";
export default function Pagination({
  pagination,
  page,
  onChange,
  busy = false,
}) {
  useEffect(() => {
    if (pagination && page > Math.max(1, pagination.pages))
      onChange(Math.max(1, pagination.pages));
  }, [pagination, page, onChange]);
  if (!pagination || pagination.pages <= 1) return null;
  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-4 mt-8 border-t border-base-300 pt-5"
    >
      <p className="text-xs text-base-content/50">
        Page {page} of {pagination.pages} · {pagination.total} items
      </p>
      <div className="flex gap-2">
        <button
          className="btn btn-sm btn-outline"
          disabled={busy || page <= 1}
          onClick={() => onChange(page - 1)}
        >
          ← Previous
        </button>
        <button
          className="btn btn-sm btn-outline"
          disabled={busy || page >= pagination.pages}
          onClick={() => onChange(page + 1)}
        >
          Next →
        </button>
      </div>
    </nav>
  );
}
