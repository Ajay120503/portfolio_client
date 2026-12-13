import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export default function ContentPager({
  items,
  renderItem,
  label,
  getTitle = (item) => item.title || item.degree || "",
}) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const suppressClickUntil = useRef(0);
  if (!items.length) return null;
  const current = Math.min(index, items.length - 1);
  const change = (delta) =>
    setIndex((current + delta + items.length) % items.length);
  return (
    <div
      className="content-pager"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onClickCapture={(event) => {
        if (performance.now() < suppressClickUntil.current) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onKeyDown={(event) => {
        if (event.target.closest("input,textarea,select,video")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          change(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={(event) => {
        touch.current = event.target.closest(
          "input,textarea,select,video,button,summary",
        )
          ? null
          : { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const dx = touch.current.x - event.changedTouches[0].clientX;
        const dy = touch.current.y - event.changedTouches[0].clientY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          suppressClickUntil.current = performance.now() + 500;
          change(dx > 0 ? 1 : -1);
        }
        touch.current = null;
      }}
    >
      <div
        className="content-pager-slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`${current + 1} of ${items.length}`}
        key={items[current]._id || current}
      >
        {renderItem(items[current], current)}
      </div>
      {items.length > 1 && (
        <div className="content-pager-controls">
          <button
            className="btn btn-outline btn-sm"
            aria-label={`Previous ${label}`}
            onClick={() => change(-1)}
          >
            <ArrowLeft size={16} />
            <span>Previous</span>
          </button>
          <p aria-live="polite">
            <span className="sr-only">{getTitle(items[current])}, </span>
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>
          <button
            className="btn btn-outline btn-sm"
            aria-label={`Next ${label}`}
            onClick={() => change(1)}
          >
            <span>Next</span>
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
