import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import CircularCarousel from "../reactbits/CircularCarousel";
import { mediaPreview } from "../../lib/mediaPreview";

export default function ProjectCarousel({ projects }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const controlsRef = useRef(null);
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const items = useMemo(
    () =>
      projects.map((project) => ({
        src: project.coverImage?.url || mediaPreview(project.title),
        fallbackSrc: mediaPreview(project.title),
        alt: project.title,
        title: project.title,
        subtitle: project.category || "Digital project",
        href: `/projects/${project.slug}`,
      })),
    [projects],
  );
  const current = projects[active] || projects[0];
  if (!items.length) return null;
  if (reduced || items.length < 2)
    return (
      <div className="project-static-grid">
        {items.map((item) => (
          <Link className="project-static-card" key={item.href} to={item.href}>
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src = item.fallbackSrc;
              }}
            />
            <div>
              <span className="eyebrow">{item.subtitle}</span>
              <h3>
                {item.title}
                <ArrowUpRight size={20} />
              </h3>
            </div>
          </Link>
        ))}
      </div>
    );
  return (
    <div className="project-carousel-shell">
      <div className="project-carousel-hint">
        <span className="eyebrow">A new perspective on every project</span>
        <span>
          <MoveHorizontal size={14} /> Drag, swipe, or use arrow keys
        </span>
      </div>
      <div className="project-carousel-stage" data-cursor="drag">
        <CircularCarousel
          items={items}
          preset="cylinder"
          cardWidth={310}
          aspectRatio={1.25}
          gap={32}
          curve={0.45}
          tilt={-8}
          autoplay={paused ? "off" : "drift"}
          speed={7}
          momentum={0.45}
          parallax={0.15}
          stretch={0.12}
          depthFade={0.72}
          fadeColor="#000000"
          controlsRef={controlsRef}
          onChange={setActive}
          onItemClick={(item, index) => {
            if (index === active) navigate(item.href);
          }}
        />
      </div>
      <div className="project-carousel-footer">
        <div className="project-carousel-selected">
          <span className="project-carousel-index">
            {String(Math.min(active + 1, projects.length)).padStart(2, "0")}
            <small> / {String(projects.length).padStart(2, "0")}</small>
          </span>
          <div>
            <p className="eyebrow">{current.category || "Digital project"}</p>
            <Link to={`/projects/${current.slug}`}>
              <h3>
                {current.title}
                <ArrowUpRight size={20} />
              </h3>
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="btn btn-outline btn-circle btn-sm"
            onClick={() => controlsRef.current?.previous()}
            aria-label="Previous project"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            className="btn btn-outline btn-circle btn-sm"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            aria-pressed={paused}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            className="btn btn-outline btn-circle btn-sm"
            onClick={() => controlsRef.current?.next()}
            aria-label="Next project"
          >
            <ArrowRight size={16} />
          </button>
          <Link
            to={`/projects/${current.slug}`}
            className="btn btn-primary btn-sm ml-2"
          >
            View project
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="project-carousel-dots" aria-hidden="true">
        {items.map((item, index) => (
          <span
            key={item.href}
            className={index === active ? "is-active" : ""}
          />
        ))}
      </div>
    </div>
  );
}
