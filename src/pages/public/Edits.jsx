import { mediaPreview } from "../../lib/mediaPreview";
import CreativeDriftWall from "../../components/ui/CreativeDriftWall";
import { createPortal } from "react-dom";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  Heart,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Maximize2,
  Wrench,
  Tag,
  Sparkles,
  Camera,
  TrendingUp,
  Shuffle,
  ArrowUpDown,
  RefreshCw,
  Star,
  Volume2,
  VolumeX,
  Pause,
  LayoutGrid,
  Layers,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useEdits } from "../../hooks/usePortfolioData";
import { useSettings } from "../../hooks/usePortfolioData";
import { editsAPI } from "../../api";

const CATEGORY_LABELS = {
  photo: "Photos",
  video: "Videos",
  reel: "Reels",
  "before-after": "Before & After",
  other: "Other",
};

// ── Before/After slider (enhanced) ───────────────────────────────────────────
const BeforeAfterSlider = ({ before, after }) => {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = useCallback((clientX) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.max(
      0,
      Math.min(100, ((clientX - rect.left) / rect.width) * 100),
    );
    setPos(pct);
  }, []);

  useEffect(() => {
    const onUp = () => {
      dragging.current = false;
    };
    const onMove = (e) => {
      if (!dragging.current) return;
      update(e.touches ? e.touches[0].clientX : e.clientX);
    };
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchend", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchend", onUp);
      window.removeEventListener("touchmove", onMove);
    };
  }, [update]);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-video overflow-hidden rounded-2xl cursor-ew-resize select-none shadow-2xl"
      onMouseDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onTouchStart={(e) => {
        dragging.current = true;
        update(e.touches[0].clientX);
      }}
    >
      <img
        src={after}
        className="absolute inset-0 w-full h-full object-cover"
        alt="after"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          className="absolute inset-0 w-full h-full object-cover"
          alt="before"
        />
      </div>
      <div
        className="absolute top-0 bottom-0"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-0.5 h-full bg-white/90 shadow-lg" />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center ring-2 ring-white/30">
          <ChevronLeft size={14} className="text-black" />
          <ChevronRight size={14} className="text-black" />
        </div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(event) => setPos(Number(event.target.value))}
        onMouseDown={(event) => event.stopPropagation()}
        onTouchStart={(event) => event.stopPropagation()}
        aria-label="Compare before and after"
        className="absolute bottom-4 left-4 z-20 range range-primary range-xs w-[calc(100%-2rem)]"
      />
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-bold tracking-wide shadow-sm">
        BEFORE
      </span>
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-bold tracking-wide shadow-sm">
        AFTER
      </span>
    </div>
  );
};

// ── Enhanced Lightbox with gestures and interactions ─────────────────────────
const Lightbox = ({ items, startIndex, onClose, onLike, onView, likedIds }) => {
  const [current, setCurrent] = useState(startIndex);
  const [likedLocal, setLikedLocal] = useState({});
  const [touchStart, setTouchStart] = useState(0);
  const countedRef = useRef(new Set());
  const dialogRef = useRef(null);
  const item = items[current];
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = dialogRef.current;
    root.querySelector("button")?.focus();
    const trap = (event) => {
      if (event.key !== "Tab") return;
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
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", trap);
      if (previous?.isConnected) previous.focus();
    };
  }, []);

  useEffect(() => {
    const itemId = items[current]?._id;
    if (itemId && !countedRef.current.has(itemId)) {
      countedRef.current.add(itemId);
      if (onView) onView(itemId);
    }
  }, [current, items, onView]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setCurrent((c) => Math.max(0, c - 1));
      if (e.key === "ArrowRight")
        setCurrent((c) => Math.min(items.length - 1, c + 1));
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items.length, onClose]);

  const handleLike = async (id) => {
    if (likedLocal[id] || likedIds[id]) return;
    setLikedLocal((l) => ({ ...l, [id]: true }));
    if (onLike) {
      const saved = await onLike(id);
      if (saved === false)
        setLikedLocal((previous) => ({ ...previous, [id]: false }));
    }
  };

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) setCurrent((c) => Math.min(items.length - 1, c + 1));
      else setCurrent((c) => Math.max(0, c - 1));
    }
    setTouchStart(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Creative edit viewer"
      className="fixed inset-0 z-100 bg-black/95 backdrop-blur-xl flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close creative edit viewer"
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center backdrop-blur-sm"
      >
        <X size={22} className="text-white" />
      </button>

      {current > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setCurrent((c) => c - 1);
          }}
          aria-label="Previous creative edit"
          className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center backdrop-blur-sm"
        >
          <ChevronLeft size={24} className="text-white" />
        </button>
      )}
      {current < items.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setCurrent((c) => c + 1);
          }}
          aria-label="Next creative edit"
          className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center backdrop-blur-sm"
        >
          <ChevronRight size={24} className="text-white" />
        </button>
      )}

      <div
        className="w-full max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-6 items-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={item._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {item.category === "before-after" &&
              item.beforeImage?.url &&
              item.afterImage?.url ? (
                <BeforeAfterSlider
                  before={item.beforeImage.url}
                  after={item.afterImage.url}
                />
              ) : item.mediaType === "video" ? (
                <video
                  src={item.media.url}
                  className="w-full rounded-2xl max-h-[75vh] object-contain shadow-2xl"
                  controls
                  autoPlay
                  loop
                />
              ) : (
                <img
                  src={item.media.url}
                  className="w-full rounded-2xl max-h-[75vh] object-contain shadow-2xl"
                  alt={item.title}
                  loading="lazy"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full lg:w-80 shrink-0 text-white space-y-5 bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-white/50">
              {CATEGORY_LABELS[item.category] || item.category}
            </span>
            <h3 className="text-2xl font-bold mt-1">{item.title}</h3>
            {item.description && (
              <p className="text-white/60 text-sm mt-2 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-5">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleLike(item._id)}
              aria-label={`Like ${item.title}`}
              disabled={likedLocal[item._id] || likedIds[item._id]}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                likedLocal[item._id] || likedIds[item._id]
                  ? "text-primary"
                  : "text-white/50 hover:text-primary"
              }`}
            >
              <Heart
                size={18}
                className={
                  likedLocal[item._id] || likedIds[item._id]
                    ? "fill-primary"
                    : ""
                }
              />
              {item.likes + (likedLocal[item._id] ? 1 : 0)}
            </motion.button>
            <span className="flex items-center gap-1.5 text-sm text-white/40">
              <Eye size={16} /> {item.views}
            </span>
          </div>

          {item.tools?.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2 flex items-center gap-1">
                <Wrench size={12} /> Tools
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.tools.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.tags?.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2 flex items-center gap-1">
                <Tag size={12} /> Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 text-xs text-white/30 text-center border-t border-white/10">
            {current + 1} / {items.length}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// A static grid keeps every edit reachable with a keyboard or reduced motion.
const EditCard = ({ item, index, onClick, onLike, isLikedByUser }) => {
  const isVideo = item.mediaType === "video";
  const preview =
    item.media?.thumbnail ||
    item.afterImage?.url ||
    (!isVideo && item.media?.url) ||
    mediaPreview(item.title, isVideo ? "PLAY VIDEO" : "CREATIVE EDIT");
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="creative-grid-card"
    >
      <button
        type="button"
        onClick={() => onClick(index)}
        aria-label={`View ${item.title}`}
        data-cursor="view"
        className="creative-grid-preview"
      >
        <img
          src={preview}
          alt={item.title}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.src = mediaPreview(item.title);
          }}
        />
        {isVideo && (
          <span className="creative-grid-play">
            <Play size={22} />
          </span>
        )}
        {item.isFeatured && (
          <span className="creative-grid-featured">Featured ↗</span>
        )}
      </button>
      <div className="creative-grid-caption">
        <div>
          <p className="eyebrow">
            {CATEGORY_LABELS[item.category] || "Creative edit"}
          </p>
          <h3>
            <button onClick={() => onClick(index)}>{item.title}</button>
          </h3>
        </div>
        <button
          className="creative-grid-like"
          aria-label={`Like ${item.title}`}
          disabled={isLikedByUser}
          aria-pressed={!!isLikedByUser}
          onClick={() => onLike(item._id)}
        >
          <Heart size={16} className={isLikedByUser ? "fill-primary" : ""} />
          {item.likes || 0}
        </button>
      </div>
    </motion.article>
  );
};

// ── Main Edits Section with all enhancements ─────────────────────────────────
export const EditsSection = ({ showHero = true }) => {
  const { data: rawEdits, isLoading } = useEdits();
  const [localEdits, setLocalEdits] = useState([]);
  const [likedMap, setLikedMap] = useState({});
  const [activeCategory, setActiveCategory] = useState("all");
  const [orderType, setOrderType] = useState("default");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [viewMode, setViewMode] = useState("wall");
  const [wallPaused, setWallPaused] = useState(false);
  const [viewerItems, setViewerItems] = useState([]);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const reduced = useReducedMotion();

  useEffect(() => {
    setLightboxIndex(null); // close lightbox on category/sort change
  }, [activeCategory, orderType]);

  // Sync local edits with fetched data
  useEffect(() => {
    if (rawEdits && Array.isArray(rawEdits)) {
      setLocalEdits(rawEdits);
    }
  }, [rawEdits]);

  const handleLike = async (id) => {
    if (likedMap[id]) return;
    setLikedMap((prev) => ({ ...prev, [id]: true }));
    setLocalEdits((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, likes: item.likes + 1 } : item,
      ),
    );
    try {
      await editsAPI.like(id);
      return true;
    } catch (error) {
      setLikedMap((prev) => ({ ...prev, [id]: false }));
      setLocalEdits((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, likes: Math.max(0, item.likes - 1) }
            : item,
        ),
      );
      console.error("Like failed", error);
      return false;
    }
  };

  const handleView = useCallback(async (id) => {
    try {
      const { data } = await editsAPI.getById(id);
      setLocalEdits((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, views: data.data.views } : item,
        ),
      );
      setViewerItems((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, views: data.data.views } : item,
        ),
      );
    } catch (error) {
      console.error("Could not record this view", error);
    }
  }, []);

  // Filter and sort logic
  const filteredEdits = useMemo(() => {
    let filtered =
      activeCategory === "all"
        ? localEdits
        : localEdits.filter((e) => e.category === activeCategory);
    if (orderType === "likes")
      filtered = [...filtered].sort((a, b) => b.likes - a.likes);
    else if (orderType === "views")
      filtered = [...filtered].sort((a, b) => b.views - a.views);
    else if (orderType === "random")
      filtered = [...filtered].sort(() => Math.random() - 0.5);
    else filtered = [...filtered]; // default order
    return filtered;
  }, [localEdits, activeCategory, orderType]);

  const openLightbox = (index) => {
    setViewerItems(filteredEdits);
    setLightboxIndex(index);
  };

  const categories = useMemo(
    () => ["all", ...new Set(localEdits.map((e) => e.category))],
    [localEdits],
  );

  if (isLoading) {
    return (
      <section className="py-32 flex justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="loading loading-spinner loading-lg text-primary" />
          <p className="text-base-content/50 animate-pulse">
            Loading creative edits...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="edits"
      className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* <div className="absolute top-0 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" /> */}
        {/* <div className="absolute bottom-0 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" /> */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {showHero && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-16 text-center"
          >
            <div className="relative z-10 inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-primary/10   text-primary mb-6 shadow-xl backdrop-blur-sm">
              <Camera size={44} />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight">
              Creative{" "}
              <span className="bg-primary/10    bg-clip-text text-transparent">
                Edits
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-base-content/70 leading-relaxed">
              A curated showcase of photo edits, video productions, and creative
              work. Click any piece to explore, like your favorites, and get
              inspired.
            </p>
          </motion.div>
        )}

        {/* Sticky filter + sort bar */}
        <div className="sticky top-20 z-20 bg-base-100/80 backdrop-blur-md rounded-2xl p-3 mb-10 shadow-lg border border-base-200">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${
                    activeCategory === cat
                      ? "bg-primary text-primary-content shadow-md shadow-primary/30 scale-105"
                      : "bg-base-200/80 text-base-content/70 hover:text-base-content hover:bg-base-200"
                  }`}
                >
                  {cat === "all"
                    ? `All (${localEdits.length})`
                    : `${CATEGORY_LABELS[cat] || cat} (${
                        localEdits.filter((e) => e.category === cat).length
                      })`}
                </motion.button>
              ))}
            </div>

            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderType("default")}
                className={`p-2 rounded-full transition-all ${
                  orderType === "default"
                    ? "bg-primary/20 text-primary"
                    : "bg-base-200 text-base-content/60 hover:bg-base-300"
                }`}
                title="Default order"
              >
                <ArrowUpDown size={18} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderType("likes")}
                className={`p-2 rounded-full transition-all ${
                  orderType === "likes"
                    ? "bg-primary/20 text-primary"
                    : "bg-base-200 text-base-content/60 hover:bg-base-300"
                }`}
                title="Most liked"
              >
                <TrendingUp size={18} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderType("random")}
                className={`p-2 rounded-full transition-all ${
                  orderType === "random"
                    ? "bg-primary/20 text-primary"
                    : "bg-base-200 text-base-content/60 hover:bg-base-300"
                }`}
                title="Random shuffle"
              >
                <Shuffle size={18} />
              </motion.button>
              {orderType !== "default" && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setOrderType("default")}
                  className="p-2 rounded-full bg-base-200 text-primary hover:bg-base-300"
                  title="Reset order"
                >
                  <RefreshCw size={18} />
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {filteredEdits.length > 0 && (
          <div className="creative-gallery-toolbar">
            <div>
              <p className="eyebrow">The creative playground</p>
              <p>
                {reduced
                  ? "Motion reduced. Explore each piece at your pace."
                  : "A moving collection. Hover to pause, click to explore."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                className={`btn btn-sm ${viewMode === "wall" && !reduced ? "btn-primary" : "btn-outline"}`}
                disabled={!!reduced}
                aria-pressed={viewMode === "wall" && !reduced}
                onClick={() => setViewMode("wall")}
              >
                <Layers size={15} />
                Drift wall
              </button>
              <button
                className={`btn btn-sm ${viewMode === "grid" || reduced ? "btn-primary" : "btn-outline"}`}
                aria-pressed={viewMode === "grid" || !!reduced}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid size={15} />
                Browse grid
              </button>
              {viewMode === "wall" && !reduced && (
                <button
                  className="btn btn-sm btn-outline"
                  aria-label={
                    wallPaused ? "Play drift wall" : "Pause drift wall"
                  }
                  aria-pressed={wallPaused}
                  onClick={() => setWallPaused(!wallPaused)}
                >
                  {wallPaused ? <Play size={15} /> : <Pause size={15} />}
                  {wallPaused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>
        )}
        {filteredEdits.length === 0 ? (
          <div className="text-center py-24">
            <Camera size={56} className="mx-auto text-base-content/20 mb-4" />
            <p className="text-base-content/50 text-lg">
              No edits in this category yet.
            </p>
          </div>
        ) : viewMode === "wall" && !reduced ? (
          <CreativeDriftWall
            items={filteredEdits}
            onSelect={openLightbox}
            paused={wallPaused || lightboxIndex !== null}
          />
        ) : (
          <LayoutGroup>
            <motion.div
              layout
              className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
            >
              {filteredEdits.map((item, i) => (
                <div key={item._id} className="break-inside-avoid mb-5">
                  <EditCard
                    item={item}
                    index={i}
                    onClick={openLightbox}
                    onLike={handleLike}
                    isLikedByUser={likedMap[item._id]}
                  />
                </div>
              ))}
            </motion.div>
          </LayoutGroup>
        )}
      </div>

      {lightboxIndex !== null &&
        createPortal(
          <AnimatePresence>
            <Lightbox
              items={viewerItems}
              startIndex={lightboxIndex}
              onClose={closeLightbox}
              onLike={handleLike}
              likedIds={likedMap}
              onView={handleView}
            />
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
};

// ── Full page with layout ────────────────────────────────────────────────────
const Edits = () => {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Edits | {settings?.siteTitle || "Portfolio"}</title>
        <meta
          name="description"
          content="Creative photo and video edits showcase - unique edits gallery with interactive features"
        />
      </Helmet>
      <div className="public-page min-h-screen bg-primary/10  ">
        <Navbar />
        <main>
          <EditsSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Edits;
