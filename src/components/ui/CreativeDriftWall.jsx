import { useEffect, useState } from "react";
import DriftWall from "../reactbits/DriftWall";
import { mediaPreview } from "../../lib/mediaPreview";

export default function CreativeDriftWall({ items, onSelect, paused }) {
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const tiles = items.map((item, index) => ({
    image:
      item.media?.thumbnail ||
      item.afterImage?.url ||
      (item.mediaType === "image" && item.media?.url) ||
      mediaPreview(
        item.title,
        item.mediaType === "video" ? "PLAY VIDEO" : "CREATIVE EDIT",
      ),
    fallbackSrc: mediaPreview(item.title, "CREATIVE EDIT"),
    title: item.title,
    subtitle:
      item.category === "before-after"
        ? "Before & after"
        : item.mediaType === "video"
          ? "Play video"
          : "Explore edit",
    index,
  }));
  return (
    <div className="creative-drift-stage">
      <DriftWall
        items={tiles}
        columns={Math.min(compact ? 3 : 5, Math.max(1, items.length))}
        tileWidth={compact ? 150 : 220}
        tileHeight={compact ? 170 : 240}
        gap={compact ? 12 : 20}
        speed={24}
        tilt={12}
        turn={-10}
        roll={-7}
        parallax={0.22}
        dim={0.85}
        overlayColor="#000000"
        lift={28}
        paused={paused}
        pauseOnHover
        onItemClick={(item) => onSelect(item.index)}
      />
    </div>
  );
}
