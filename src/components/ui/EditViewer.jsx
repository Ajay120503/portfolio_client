import RichContent from "./RichContent";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  X,
  Heart,
  Eye,
  Wrench,
  Tag,
  ImageOff,
} from "lucide-react";
import BeforeAfterComparison from "./BeforeAfterComparison";

const categoryLabels = {
  photo: "Photo edit",
  video: "Video",
  reel: "Reel",
  "before-after": "Before & after",
  other: "Creative edit",
};
export default function EditViewer({
  items,
  startIndex,
  onClose,
  onLike,
  onView,
  likedIds = {},
}) {
  const [current, setCurrent] = useState(() =>
    Math.min(Math.max(startIndex, 0), items.length - 1),
  );
  const [likedLocal, setLikedLocal] = useState({});
  const [failedMedia, setFailedMedia] = useState({});
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchRef = useRef(null);
  const countedRef = useRef(new Set());
  const headingId = useId();
  const instructionsId = useId();
  const item = items[current];
  const navigate = useCallback(
    (delta) =>
      setCurrent((index) =>
        Math.max(0, Math.min(items.length - 1, index + delta)),
      ),
    [items.length],
  );

  useEffect(() => {
    const root = dialogRef.current;
    if (!root) return;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "Tab") {
        const elements = [
          ...root.querySelectorAll(
            "button:not(:disabled), a[href], input, video[controls]",
          ),
        ];
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      if (
        event.target.closest?.(
          'input,textarea,select,video,[contenteditable="true"]',
        )
      )
        return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        navigate(event.key === "ArrowRight" ? 1 : -1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", handleKey);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [navigate, onClose]);

  useEffect(() => {
    if (!item?._id || countedRef.current.has(item._id)) return;
    countedRef.current.add(item._id);
    onView?.(item._id);
  }, [item?._id, onView]);
  useEffect(() => {
    if (document.activeElement?.disabled) closeRef.current?.focus();
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
    const details = dialogRef.current?.querySelector(".edit-viewer-details");
    if (details) details.scrollTop = 0;
  }, [current]);

  const like = async () => {
    if (likedLocal[item._id] || likedIds[item._id]) return;
    setLikedLocal((previous) => ({ ...previous, [item._id]: true }));
    try {
      if ((await onLike?.(item._id)) === false)
        setLikedLocal((previous) => ({ ...previous, [item._id]: false }));
    } catch {
      setLikedLocal((previous) => ({ ...previous, [item._id]: false }));
    }
  };
  if (!item) return null;
  const liked = likedLocal[item._id] || likedIds[item._id];
  const isComparison =
    item.category === "before-after" &&
    item.beforeImage?.url &&
    item.afterImage?.url;
  return (
    <div
      ref={dialogRef}
      className="edit-viewer fixed"
      role="dialog"
      aria-modal="true"
      aria-label="Creative edit viewer"
      aria-describedby={instructionsId}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <header className="edit-viewer-header">
        <div className="edit-viewer-heading">
          <span className="eyebrow">Creative archive</span>
          <p>
            {String(current + 1).padStart(2, "0")}{" "}
            <span>/ {String(items.length).padStart(2, "0")}</span>
          </p>
        </div>
        <p id={instructionsId} className="edit-viewer-instructions">
          Use ← → to explore · Esc to close
        </p>
        <div className="edit-viewer-navigation">
          <button
            className="edit-viewer-icon"
            onClick={() => navigate(-1)}
            disabled={current === 0}
            aria-label="Previous creative edit"
          >
            <ArrowLeft size={19} />
          </button>
          <button
            className="edit-viewer-icon"
            onClick={() => navigate(1)}
            disabled={current === items.length - 1}
            aria-label="Next creative edit"
          >
            <ArrowRight size={19} />
          </button>
          <button
            ref={closeRef}
            className="edit-viewer-icon edit-viewer-close"
            onClick={onClose}
            aria-label="Close creative edit viewer"
          >
            <X size={20} />
          </button>
        </div>
      </header>
      <div className="edit-viewer-body">
        <div
          className="edit-viewer-media"
          onTouchStart={(event) => {
            touchRef.current = event.target.closest(
              "video,input,[data-no-swipe],button",
            )
              ? null
              : { x: event.touches[0].clientX, y: event.touches[0].clientY };
          }}
          onTouchEnd={(event) => {
            if (!touchRef.current) return;
            const dx = touchRef.current.x - event.changedTouches[0].clientX;
            const dy = touchRef.current.y - event.changedTouches[0].clientY;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
              navigate(dx > 0 ? 1 : -1);
            touchRef.current = null;
          }}
        >
          {isComparison ? (
            <BeforeAfterComparison
              key={item._id}
              before={item.beforeImage.url}
              after={item.afterImage.url}
            />
          ) : failedMedia[item._id] || !item.media?.url ? (
            <div className="edit-viewer-media-error" role="status">
              <ImageOff size={32} />
              <p>This preview couldn’t load.</p>
              {item.media?.url && (
                <a
                  href={item.media.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline"
                >
                  Open original
                </a>
              )}
            </div>
          ) : item.mediaType === "video" ? (
            <video
              key={item._id}
              src={item.media.url}
              poster={item.media.thumbnail || undefined}
              controls
              playsInline
              preload="metadata"
              onError={() =>
                setFailedMedia((previous) => ({
                  ...previous,
                  [item._id]: true,
                }))
              }
            />
          ) : (
            <img
              key={item._id}
              src={item.media.url}
              alt={item.title}
              decoding="async"
              onError={() =>
                setFailedMedia((previous) => ({
                  ...previous,
                  [item._id]: true,
                }))
              }
            />
          )}
        </div>
        <aside className="edit-viewer-details" aria-labelledby={headingId}>
          <div className="edit-viewer-detail-top">
            <span className="eyebrow">
              {categoryLabels[item.category] || "Creative edit"}
            </span>
            {item.isFeatured && (
              <span className="edit-viewer-featured">Featured</span>
            )}
          </div>
          <h2 id={headingId}>{item.title}</h2>
          <div className="edit-viewer-stats">
            <button
              onClick={like}
              disabled={!!liked}
              aria-label={`Like ${item.title}`}
              aria-pressed={!!liked}
            >
              <Heart size={17} fill={liked ? "currentColor" : "none"} />
              <span>{(item.likes || 0) + (likedLocal[item._id] ? 1 : 0)}</span>
              <span>{liked ? "Liked" : "Like"}</span>
            </button>
            <span>
              <Eye size={17} />
              {item.views || 0} views
            </span>
          </div>
          {item.description && (
            <section className="edit-viewer-description">
              <h3>Behind the edit</h3>
              <div className="edit-story-content">
                <RichContent content={item.description} />
              </div>
            </section>
          )}
          {!!item.tools?.length && (
            <section className="edit-viewer-meta">
              <h3>
                <Wrench size={13} />
                Tools used
              </h3>
              <div>
                {item.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </section>
          )}
          {!!item.tags?.length && (
            <section className="edit-viewer-meta">
              <h3>
                <Tag size={13} />
                Tags
              </h3>
              <div>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>
          )}
          <p className="edit-viewer-detail-note">
            A closer look at the craft. Explore another piece using the controls
            above.
          </p>
        </aside>
      </div>
    </div>
  );
}
