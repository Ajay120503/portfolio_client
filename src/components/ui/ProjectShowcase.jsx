import { lazy, Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  ExternalLink,
  MoveHorizontal,
} from "lucide-react";
import { useGalleryCapabilities } from "../../hooks/useGalleryCapabilities";
import { mediaPreview } from "../../lib/mediaPreview";
import ContentPager from "./ContentPager";
import ExpandableCopy from "./ExpandableCopy";
import GalleryBoundary from "./GalleryBoundary";
const CircularGallery = lazy(() => import("../reactbits/CircularGallery"));
const FlexCarousel = lazy(() => import("../reactbits/FlexCarousel"));
export function ProjectPreview({ project, showImage = true }) {
  const image = project.coverImage?.url || mediaPreview(project.title);
  return (
    <article className="project-showcase-card">
      {showImage && (
        <Link
          to={`/projects/${project.slug}`}
          className="project-showcase-image"
          aria-label={`View ${project.title}`}
        >
          <img
            src={image}
            alt={project.title}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = mediaPreview(project.title);
            }}
          />
        </Link>
      )}
      <div className="project-showcase-copy">
        <div className="showcase-overline">
          <span className="eyebrow">{project.category || "Selected work"}</span>
          {project.featured && <span>Featured ↗</span>}
          {project.status && (
            <span>
              {project.status === "in-progress"
                ? "In progress"
                : project.status === "completed"
                  ? "Completed"
                  : "Archived"}
            </span>
          )}
        </div>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <ExpandableCopy text={project.description} limit={190} />
        {!!project.technologies?.length && (
          <ul className="showcase-chips" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        <div className="showcase-actions">
          <Link
            className="btn btn-primary btn-sm"
            to={`/projects/${project.slug}`}
          >
            View project
            <ArrowUpRight size={16} />
          </Link>
          {project.githubUrl && (
            <a
              className="btn btn-outline btn-sm"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              className="btn btn-outline btn-sm"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live preview`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
export default function ProjectShowcase({ projects }) {
  const { compact, reduced, webgl } = useGalleryCapabilities({ gpu: true });
  const [mode, setMode] = useState("circular");
  const [active, setActive] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const fail = useCallback(() => setUnavailable(true), []);
  const navigate = useNavigate();
  const controlsRef = useRef(null);
  const images = useMemo(
    () =>
      projects.map((project) => ({
        image: project.coverImage?.url || mediaPreview(project.title),
        src: project.coverImage?.url || mediaPreview(project.title),
        text: project.title,
        title: project.title,
        alt: project.title,
        subtitle: project.category || "Project",
        href: `/projects/${project.slug}`,
      })),
    [projects],
  );
  if (!projects.length) return null;
  const native = (
    <ContentPager
      key={projects.map((item) => item._id).join("|")}
      items={projects}
      renderItem={(item) => <ProjectPreview project={item} />}
      label="projects"
    />
  );
  if (compact || reduced || !webgl || unavailable || projects.length === 1)
    return <div className="showcase-bleed">{native}</div>;
  const move = (delta) => {
    const next = (active + delta + projects.length) % projects.length;
    controlsRef.current?.focus(next);
    setActive(next);
  };
  const current = projects[active % projects.length] || projects[0];
  return (
    <div className="project-showcase showcase-bleed">
      <div className="showcase-toolbar">
        <p>
          <MoveHorizontal size={15} />
          Drag to explore · select a project for details
        </p>
        <div aria-label="Project gallery style">
          {[
            ["circular", "Circular gallery"],
            ["flex", "Flex carousel"],
          ].map(([value, title]) => (
            <button
              key={value}
              aria-pressed={mode === value}
              onClick={() => {
                setMode(value);
                setActive(0);
              }}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <GalleryBoundary
        key={`${mode}-${projects.map((item) => item._id).join("|")}`}
        fallback={native}
      >
        <Suspense fallback={native}>
          <div className="project-showcase-stage" data-cursor="drag">
            {mode === "circular" ? (
              <CircularGallery
                controlsRef={controlsRef}
                items={images}
                bend={1.6}
                itemAspect={1.3}
                textColor="#e4ff43"
                font="600 24px Inter, sans-serif"
                showTitles={false}
                fadeEdges={0}
                shadow={0}
                wave={0.3}
                autoScroll={0}
                openOnClick={false}
                intro={false}
                onActiveChange={setActive}
                onItemClick={(item) => navigate(item.href)}
                onUnavailable={fail}
              />
            ) : (
              <FlexCarousel
                controlsRef={controlsRef}
                items={images}
                cardHeight={0.75}
                gap={22}
                radius={10}
                dispersion={0}
                liquid={0.15}
                fit="natural"
                captureWheel={false}
                autoplay={false}
                captions={false}
                focusOnClick={false}
                onChange={setActive}
                onSelect={(_, item) => navigate(item.href)}
                onUnavailable={fail}
              />
            )}
          </div>
          <div className="project-showcase-navigation">
            <button
              className="btn btn-outline btn-sm"
              onClick={() => move(-1)}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} />
              Previous
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => move(1)}
              aria-label="Next project"
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="project-showcase-selected">
            <span className="showcase-position">
              {String((active % projects.length) + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <ProjectPreview
              key={current._id}
              project={current}
              showImage={false}
            />
          </div>
        </Suspense>
      </GalleryBoundary>
    </div>
  );
}
