import { useSyncExternalStore } from "react";
import { queryClient } from "../../lib/queryClient";
const cache = queryClient.getQueryCache();
const subscribe = (callback) => cache.subscribe(callback);
const snapshot = () =>
  cache
    .getAll()
    .filter(
      (query) =>
        query.getObserversCount() > 0 &&
        query.state.status === "error" &&
        query.state.error?.response?.status !== 404,
    )
    .map((query) => query.queryHash)
    .sort()
    .join("|");
export default function DataStatus() {
  const errors = useSyncExternalStore(subscribe, snapshot);
  if (!errors) return null;
  return (
    <div
      role="alert"
      className="border-b border-primary bg-black text-primary px-5 py-3 text-sm flex flex-wrap items-center justify-center gap-3"
    >
      <p>Some content couldn’t load. Check your connection and try again.</p>
      <button
        className="btn btn-sm btn-outline"
        onClick={() =>
          queryClient.refetchQueries({
            type: "active",
            predicate: (query) => query.state.status === "error",
          })
        }
      >
        Retry
      </button>
    </div>
  );
}
