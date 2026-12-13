import CollectionState from "../../components/ui/CollectionState";
import EditViewer from "../../components/ui/EditViewer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import { mediaPreview } from "../../lib/mediaPreview";
import CreativeDriftWall from "../../components/ui/CreativeDriftWall";
import { createPortal } from "react-dom";
import { useState, useEffect, useCallback, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  Heart,
  Play,
  Camera,
  TrendingUp,
  Shuffle,
  ArrowUpDown,
  RefreshCw,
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
  const { data: rawEdits, isLoading, isError, refetch } = useEdits();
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

  return (
    <section id="edits" className="public-section edits-showcase-section">
      <div className="public-container">
        {showHero && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="public-page-heading"
          >
            <PublicSectionHeading
              as="h1"
              kicker="The creative playground"
              title="Creative"
              accent="Edits"
              description="A curated showcase of photo edits, video productions, and creative work. Click any piece to explore, like your favorites, and get inspired."
            />
          </motion.div>
        )}

        {/* Filters share the catalogue surface used by Projects. */}
        <div className="edits-filters">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`btn btn-sm ${activeCategory === cat ? "btn-primary" : "btn-outline"}`}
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
                aria-pressed={orderType === "default"}
                className={`btn btn-sm btn-square ${orderType === "default" ? "btn-primary" : "btn-outline"}`}
                title="Default order"
              >
                <ArrowUpDown size={18} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderType("likes")}
                aria-pressed={orderType === "likes"}
                className={`btn btn-sm btn-square ${orderType === "likes" ? "btn-primary" : "btn-outline"}`}
                title="Most liked"
              >
                <TrendingUp size={18} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderType("random")}
                aria-pressed={orderType === "random"}
                className={`btn btn-sm btn-square ${orderType === "random" ? "btn-primary" : "btn-outline"}`}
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
                  className="btn btn-sm btn-square btn-outline"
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
                {reduced || viewMode === "grid"
                  ? "Explore each piece at your pace. Open an edit for a closer look."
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
        {isLoading || (isError && !localEdits.length) ? (
          <CollectionState
            pending={isLoading}
            error={isError}
            onRetry={refetch}
          />
        ) : filteredEdits.length === 0 ? (
          <div className="text-center py-24">
            <Camera size={56} className="mx-auto text-base-content/65 mb-4" />
            <p className="text-base-content/65 text-lg">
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
            <EditViewer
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
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <EditsSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Edits;
