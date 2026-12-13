import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import BlurText from "../../components/reactbits/BlurText";
import PortfolioTilt from "../../components/ui/PortfolioTilt";
import { mediaPreview } from "../../lib/mediaPreview";
import { ServicesSection } from "./Services";
import { EducationSection } from "./Education";
import ProjectCarousel from "../../components/ui/ProjectCarousel";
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
  const { data, isPending } = useProjects({ limit: 8 });
  const projects = (data?.data || []).filter(
    (project) => project?.title?.trim() && project?.slug,
  );
  if (!isPending && !projects.length) return null;
  return (
    <section id="selected-work" className="public-section">
      <div className="public-container">
        <div className="flex flex-wrap gap-5 items-end justify-between mb-10">
          <div>
            <PublicSectionHeading
              kicker="01 / Selected work"
              title="Ideas made"
              accent="real."
            />
          </div>
          <Link to="/projects" className="btn btn-outline btn-sm">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>
        {isPending && !projects.length ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : (
          <ProjectCarousel projects={projects} />
        )}
      </div>
    </section>
  );
}
export default function Home() {
  const { data: profile, isPending } = useProfile();
  const { data: settings } = useSettings();
  const hasProfile = [
    profile?.fullName,
    profile?.tagline,
    profile?.subTagline,
    profile?.avatar?.url,
  ].some((value) => typeof value === "string" && value.trim());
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
          ) : hasProfile ? (
            <section className="hero-layout">
              <motion.div {...reveal}>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-primary" />
                  <p className="eyebrow">
                    {profile?.tagline || "Developer & creative thinker"}
                  </p>
                </div>
                <h1
                  className="hero-heading"
                  aria-label="Thoughtful ideas. Lasting impact."
                >
                  <BlurText
                    text="Thoughtful ideas."
                    trigger="load"
                    delay={70}
                    distance={20}
                    blur={6}
                    stepDuration={0.2}
                  />
                  <BlurText
                    text="Lasting impact."
                    trigger="load"
                    className="text-primary"
                    delay={70}
                    distance={20}
                    blur={6}
                    stepDuration={0.2}
                  />
                </h1>
                {profile?.fullName && (
                  <p className="text-lg font-medium mb-3">
                    Hi, I’m {profile.fullName}.
                  </p>
                )}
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
                  <Link
                    to="/contact"
                    className="inline-flex gap-2 items-center text-xs uppercase tracking-widest"
                  >
                    <ArrowDown size={16} />
                    Start a conversation
                  </Link>
                </div>
              </motion.div>
              <motion.div
                {...reveal}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="hero-portrait"
              >
                <PortfolioTilt
                  src={
                    profile?.avatar?.url ||
                    mediaPreview(
                      profile.fullName || profile.tagline,
                      "PORTFOLIO",
                    )
                  }
                  alt={profile.fullName || "Portfolio portrait"}
                  className="hero-portrait-tilt"
                />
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
          ) : null}
          <div id="portfolio-sections">
            <SelectedWork />
            <SkillsSection showHero={false} hideWhenEmpty />
            <ExperienceSection hideWhenEmpty />
            <TestimonialsSection hideWhenEmpty />
            <ServicesSection showHero={false} showCta={false} hideWhenEmpty />
            <EducationSection hideWhenEmpty />
          </div>
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
