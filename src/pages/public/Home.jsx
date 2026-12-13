import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Code2,
} from "lucide-react";
import { HelmetProvider, Helmet } from "react-helmet-async";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import {
  useProfile,
  useSettings,
  useProjects,
} from "../../hooks/usePortfolioData";
import { ExperienceSection } from "./Experience";
import { SkillsSection } from "./Skills";
import { TestimonialsSection } from "./TestimonialsSection";
import Loader, { SkeletonCard } from "../../components/ui/Loader";

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45 },
};
function SelectedWork() {
  const { data, isPending, isError, refetch } = useProjects({ limit: 3 });
  const projects = data?.data || [];
  return (
    <section id="selected-work" className="public-section">
      <div className="public-container">
        <div className="flex flex-wrap gap-5 items-end justify-between mb-10">
          <div>
            <p className="eyebrow mb-4">01 / Selected work</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Ideas made <span className="text-primary">real.</span>
            </h2>
          </div>
          <Link to="/projects" className="btn btn-outline btn-sm">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>
        {isError ? (
          <div role="alert" className="public-card p-6 rounded-lg">
            Projects could not be loaded.{" "}
            <button
              className="btn btn-sm btn-outline ml-3"
              onClick={() => refetch()}
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {isPending
              ? [1, 2, 3].map((n) => <SkeletonCard key={n} />)
              : projects.map((project, index) => (
                  <motion.article
                    {...reveal}
                    key={project._id}
                    className="work-card public-card-hover"
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      aria-label={`View ${project.title}`}
                    >
                      {project.coverImage?.url ? (
                        <img
                          src={project.coverImage.url}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="work-placeholder">
                          <Code2 size={72} strokeWidth={1} />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex justify-between text-xs text-base-content/45 mb-4">
                          <span>{project.category || "Digital project"}</span>
                          <span>0{index + 1}</span>
                        </div>
                        <h3 className="font-bold text-xl flex items-start justify-between gap-2">
                          {project.title}
                          <ArrowUpRight
                            className="text-primary shrink-0"
                            size={20}
                          />
                        </h3>
                        <p className="line-clamp-2 text-sm text-base-content/55 mt-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-5">
                          {project.technologies?.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="border border-base-300 rounded-full px-3 py-1 text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
          </div>
        )}
        {!isPending && !isError && projects.length === 0 && (
          <p className="border border-base-300 rounded-lg p-8 text-base-content/55">
            New work is on the way. Let’s talk about what we could create
            together.
          </p>
        )}
      </div>
    </section>
  );
}
export default function Home() {
  const { data: profile, isPending, isError, refetch } = useProfile();
  const { data: settings } = useSettings();
  const initials = (profile?.fullName || "Portfolio")
    .split(" ")
    .slice(0, 2)
    .map((name) => name[0])
    .join("");
  return (
    <HelmetProvider>
      <Helmet>
        <title>
          {settings?.seoMeta?.title || settings?.siteTitle || "Portfolio"}
        </title>
        <meta
          name="description"
          content={
            settings?.seoMeta?.description ||
            settings?.siteDescription ||
            "Thoughtful digital experiences, built with purpose."
          }
        />
        <meta name="theme-color" content="#e4ff43" />
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          {isPending ? (
            <Loader text="Bringing the portfolio together…" />
          ) : isError ? (
            <div className="loading-studio" role="alert">
              <p className="text-2xl font-bold">A little trouble connecting.</p>
              <p className="text-base-content/55 text-center">
                The portfolio couldn’t load. Please try again.
              </p>
              <button onClick={() => refetch()} className="btn btn-primary">
                Try again
              </button>
            </div>
          ) : (
            <section className="hero-layout">
              <motion.div {...reveal}>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-primary" />
                  <p className="eyebrow">
                    {profile?.tagline || "Developer & creative thinker"}
                  </p>
                </div>
                <h1 className="hero-heading">
                  Thoughtful
                  <br />
                  ideas.{" "}
                  <em>
                    Lasting
                    <br />
                    impact.
                  </em>
                </h1>
                <p className="text-lg font-medium mb-3">
                  Hi, I’m {profile?.fullName || "a digital creator"}.
                </p>
                <p className="text-sm md:text-base leading-relaxed text-base-content/55 max-w-lg">
                  {profile?.bio ||
                    profile?.subTagline ||
                    "I turn complex challenges into useful, carefully crafted digital experiences. Explore my work and let’s build something meaningful."}
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                  <Link className="btn btn-primary" to="/projects">
                    Explore my work <ArrowUpRight size={18} />
                  </Link>
                  <Link
                    className="btn btn-outline"
                    to={
                      profile?.ctaButtonLink?.startsWith("/")
                        ? profile.ctaButtonLink
                        : `/${profile?.ctaButtonLink || "contact"}`
                    }
                  >
                    {profile?.ctaButtonText || "Let’s connect"}
                  </Link>
                  {profile?.resumeUrl && (
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                      aria-label="Download resume"
                    >
                      <Download size={18} />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-5 mt-10 text-base-content/50">
                  {profile?.socialLinks?.github && (
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {profile?.socialLinks?.linkedin && (
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={20} />
                    </a>
                  )}
                  <a
                    href="#selected-work"
                    className="inline-flex gap-2 items-center text-xs uppercase tracking-widest"
                  >
                    <ArrowDown size={16} />
                    Scroll to explore
                  </a>
                </div>
              </motion.div>
              <motion.div
                {...reveal}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="hero-portrait"
              >
                {profile?.avatar?.url ? (
                  <img
                    src={profile.avatar.url}
                    alt={profile.fullName || "Portfolio portrait"}
                    fetchPriority="high"
                  />
                ) : (
                  <div className="hero-monogram" aria-hidden="true">
                    {initials}
                    <span className="text-4xl">↗</span>
                  </div>
                )}
                <div className="hero-caption">
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold">
                      {profile?.isAvailableForWork
                        ? profile.availabilityText || "Available for work"
                        : "Made with purpose"}
                    </p>
                    <p className="text-sm mt-1">
                      {profile?.location || "Ideas without boundaries"}
                    </p>
                  </div>
                  <ArrowUpRight size={28} />
                </div>
              </motion.div>
            </section>
          )}
          <SelectedWork />
          <ExperienceSection />
          <SkillsSection showHero={false} />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
