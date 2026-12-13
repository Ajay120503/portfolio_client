import { useParams, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  FileText,
} from "lucide-react";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import {
  DetailShell,
  DetailState,
  ReadingContent,
  SharePage,
  DetailEnd,
} from "../../components/ui/DetailExperience";
import { useProjectBySlug, useSettings } from "../../hooks/usePortfolioData";
export default function ProjectDetail() {
  const { slug } = useParams();
  const {
    data: project,
    isLoading,
    isError,
    error,
    refetch,
  } = useProjectBySlug(slug);
  const { data: settings } = useSettings();
  if (isLoading || !project)
    return (
      <DetailState
        pending={isLoading}
        error={isError && error?.response?.status !== 404}
        onRetry={refetch}
        back="/projects"
        label="projects"
      />
    );
  const images = (project.images || []).filter((image) => image?.url);
  const links = [
    ["Open live project", project.liveUrl, ExternalLink],
    ["View source code", project.githubUrl, Github],
    ["Read case study", project.caseStudyUrl, FileText],
  ].filter(([, url]) => /^https?:\/\//i.test(url || ""));
  const year = new Date(project.createdAt).getFullYear();
  return (
    <HelmetProvider>
      <Helmet>
        <title>
          {project.title} | {settings?.siteTitle || "Portfolio"}
        </title>
        <meta name="description" content={project.description} />
        <meta property="og:title" content={project.title} />
        {project.coverImage?.url && (
          <meta property="og:image" content={project.coverImage.url} />
        )}
      </Helmet>
      <DetailShell>
        <div className="detail-topline">
          <Link className="detail-back" to="/projects">
            <ArrowLeft size={16} />
            All projects
          </Link>
          <span>
            {project.category || "Selected work"}
            {project.featured ? " / Featured" : ""}
          </span>
        </div>
        <PublicSectionHeading
          as="h1"
          kicker="Project / A closer look"
          title={project.title}
          description={project.description}
        />
        <div className="project-facts-strip">
          <dl>
            {project.status && (
              <div>
                <dt>Status</dt>
                <dd>{project.status.replace(/-/g, " ")}</dd>
              </div>
            )}
            {Number.isFinite(year) && (
              <div>
                <dt>Year</dt>
                <dd>{year}</dd>
              </div>
            )}
            {project.category && (
              <div>
                <dt>Discipline</dt>
                <dd>{project.category}</dd>
              </div>
            )}
            <div>
              <dt>Project views</dt>
              <dd>{project.views ?? 0}</dd>
            </div>
          </dl>
          {!!links.length && (
            <a
              href={links[0][1]}
              target="_blank"
              rel="noopener noreferrer"
              className="project-primary-link"
            >
              {links[0][0]}
              <ArrowUpRight size={24} />
            </a>
          )}
        </div>
        {project.coverImage?.url && (
          <SectionReveal>
            <figure className="detail-cover project-cover">
              <img
                src={project.coverImage.url}
                alt={project.title}
                fetchPriority="high"
              />
              <figcaption>
                <span>{project.title}</span>
                <span>Project preview / 01</span>
              </figcaption>
            </figure>
          </SectionReveal>
        )}
        <div
          className={`case-study-layout ${!project.longDescription && !images.length ? "case-study-layout--compact" : ""}`}
        >
          <aside className="case-study-rail">
            <div className="case-study-card">
              {(project.longDescription || images.length > 0) && (
                <>
                  <p className="eyebrow">Project directory</p>
                  <nav aria-label="Project sections">
                    {project.longDescription && (
                      <a href="#project-story">
                        01 / Behind the project
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    {!!images.length && (
                      <a href="#project-gallery">
                        02 / The details
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </nav>
                </>
              )}
              {!!project.technologies?.length && (
                <section>
                  <h2>Built with</h2>
                  <div className="detail-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </section>
              )}
              {!!links.length && (
                <section>
                  <h2>Explore the work</h2>
                  <div className="project-external-links">
                    {links.map(([label, url, Icon]) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon size={16} />
                        {label}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                </section>
              )}
              <SharePage title={project.title} />
            </div>
          </aside>
          <div className="case-study-main">
            {project.longDescription && (
              <section id="project-story" className="case-study-story">
                <div className="detail-chapter-heading">
                  <p className="eyebrow">01 / Behind the project</p>
                  <h2>
                    The thinking.
                    <br />
                    <span>The making.</span>
                  </h2>
                </div>
                <ReadingContent
                  key={slug}
                  content={project.longDescription}
                  label="Inside the project"
                />
              </section>
            )}
            {!!images.length && (
              <section id="project-gallery" className="project-gallery-story">
                <div className="detail-chapter-heading">
                  <p className="eyebrow">02 / The details</p>
                  <h2>A closer look.</h2>
                  <p>Open a frame to view the original image.</p>
                </div>
                <div className="project-contact-sheet">
                  {images.map((image, index) => (
                    <a
                      key={`${image.url}-${index}`}
                      href={image.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <figure>
                        <div>
                          <img
                            src={image.url}
                            alt={`${project.title} — view ${index + 1}`}
                            loading="lazy"
                          />
                        </div>
                        <figcaption>
                          <span>
                            Frame {String(index + 1).padStart(2, "0")}
                          </span>
                          <ArrowUpRight size={18} />
                        </figcaption>
                      </figure>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
        <DetailEnd back="/projects" label="More projects" />
      </DetailShell>
    </HelmetProvider>
  );
}
