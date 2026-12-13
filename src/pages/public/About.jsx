import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Globe,
  GraduationCap,
  Briefcase,
  User,
  Plus,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PortfolioTilt from "../../components/ui/PortfolioTilt";
import SectionReveal from "../../components/ui/SectionReveal";
import RichContent from "../../components/ui/RichContent";
import BlurText from "../../components/reactbits/BlurText";
import { SkeletonText } from "../../components/ui/Loader";
import {
  useAbout,
  useProfile,
  useSettings,
} from "../../hooks/usePortfolioData";
import { mediaPreview } from "../../lib/mediaPreview";

const detailIcons = {
  email: Mail,
  location: MapPin,
  phone: Phone,
  mobile: Phone,
  telephone: Phone,
  website: Globe,
  education: GraduationCap,
  experience: Briefcase,
  name: User,
};
const hasText = (value) => typeof value === "string" && value.trim().length > 0;
function DetailValue({ detail }) {
  const label = detail.key.toLowerCase().trim();
  const value = String(detail.value).trim();
  if (label.includes("email") && /^\S+@\S+\.\S+$/.test(value))
    return (
      <a href={`mailto:${value}`}>
        {value}
        <ArrowUpRight size={15} />
      </a>
    );
  if (
    (label.includes("phone") || label.includes("mobile")) &&
    /^[+\d\s()-]+$/.test(value)
  )
    return (
      <a href={`tel:${value.replace(/[^+\d]/g, "")}`}>
        {value}
        <ArrowUpRight size={15} />
      </a>
    );
  if (
    /website|portfolio|linkedin|github/.test(label) &&
    /^https?:\/\//i.test(value)
  )
    return (
      <a href={value} target="_blank" rel="noopener noreferrer">
        {value}
        <ArrowUpRight size={15} />
      </a>
    );
  return value;
}
function PersonalNotes({ facts }) {
  const [index, setIndex] = useState(0);
  const active = Math.min(index, facts.length - 1);
  return (
    <section id="about-notes" className="about-notes">
      <div className="about-notes-intro">
        <p className="eyebrow">03 / Margin notes</p>
        <h2>
          The little things
          <br />
          <span>make the person.</span>
        </h2>
        <p>A few notes beyond the work.</p>
      </div>
      <div className="about-note-stack">
        <div className="about-note-sheet">
          <div className="about-note-top">
            <span className="eyebrow">A personal note</span>
            <Plus size={18} />
          </div>
          <p className="about-note-text" aria-live="polite">
            {facts[active]}
          </p>
          <div className="about-note-bottom">
            <span>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(facts.length).padStart(2, "0")}
            </span>
            {facts.length > 1 && (
              <div>
                <button
                  aria-label="Previous personal note"
                  onClick={() =>
                    setIndex((active - 1 + facts.length) % facts.length)
                  }
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  aria-label="Next personal note"
                  onClick={() => setIndex((active + 1) % facts.length)}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function AboutLoading() {
  return (
    <div
      className="about-loading"
      role="status"
      aria-label="Loading about page"
    >
      <div className="skeleton h-16 w-2/3 rounded-lg" />
      <div className="about-loading-spread">
        <div className="skeleton aspect-[4/5] rounded-lg" />
        <div className="space-y-8">
          <div className="skeleton h-10 w-3/4 rounded" />
          <SkeletonText lines={8} />
          <SkeletonText lines={5} />
        </div>
      </div>
    </div>
  );
}
export default function About() {
  const { data: about, isPending, isError, refetch } = useAbout();
  const { data: profile } = useProfile();
  const { data: settings } = useSettings();
  const details = (about?.personalDetails || []).filter(
    (detail) =>
      hasText(detail?.key) &&
      detail.value != null &&
      String(detail.value).trim(),
  );
  const highlights = (about?.highlights || []).filter(
    (item) =>
      hasText(item?.label) && item.value != null && String(item.value).trim(),
  );
  const facts = (about?.funFacts || []).filter(hasText);
  const biography =
    hasText(about?.bio) &&
    about.bio
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .trim()
      ? about.bio
      : "";
  const hasContent =
    biography ||
    details.length ||
    highlights.length ||
    facts.length ||
    about?.profileImage?.url ||
    profile?.avatar?.url ||
    hasText(profile?.fullName);
  const heading = about?.heading?.trim() || "A little more about me.";
  const name =
    profile?.fullName?.trim() ||
    details.find((detail) => /^(full\s*)?name$/i.test(detail.key.trim()))
      ?.value;
  const hasStory = !!(biography || about?.subheading);
  const portrait =
    about?.profileImage?.url ||
    profile?.avatar?.url ||
    mediaPreview(name || heading, "ABOUT");
  return (
    <HelmetProvider>
      <Helmet>
        <title>About | {settings?.siteTitle || "Portfolio"}</title>
        <meta
          name="description"
          content={
            about?.subheading ||
            settings?.siteDescription ||
            "The person and perspective behind the work."
          }
        />
      </Helmet>
      <div className="public-page about-page min-h-screen">
        <Navbar />
        <main id="main-content" className="about-dossier">
          {isPending ? (
            <AboutLoading />
          ) : !hasContent ? (
            <section className="about-empty">
              <p className="eyebrow">About / A new chapter</p>
              <h1>
                {isError
                  ? "A little trouble connecting."
                  : "This chapter is being written."}
              </h1>
              <p>
                {isError
                  ? "The story couldn’t load. Please try again."
                  : "More about the person behind the work is on the way."}
              </p>
              {isError && (
                <button className="btn btn-outline" onClick={() => refetch()}>
                  Try again
                </button>
              )}
              <Link to="/contact" className="btn btn-primary">
                Start a conversation
                <ArrowUpRight size={17} />
              </Link>
            </section>
          ) : (
            <>
              <header className="about-opener">
                <div className="about-opener-meta">
                  <p className="eyebrow">
                    Portfolio / The person behind the work
                  </p>
                  <span>About — 01</span>
                </div>
                <div className="about-headline">
                  <h1 aria-label={heading}>
                    <BlurText
                      text={heading}
                      delay={65}
                      blur={5}
                      distance={18}
                      stepDuration={0.2}
                    />
                  </h1>
                  <svg
                    className="about-asterisk"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    <g stroke="currentColor" strokeWidth="2">
                      <path d="M50 4v92M4 50h92M17 17l66 66M17 83l66-66" />
                      <circle cx="50" cy="50" r="22" fill="#000" />
                    </g>
                    <circle cx="50" cy="50" r="6" fill="currentColor" />
                  </svg>
                </div>
                {(hasStory || details.length > 0 || facts.length > 0) && (
                  <nav
                    className="about-chapter-nav"
                    aria-label="About page chapters"
                  >
                    {(biography || about?.subheading) && (
                      <a href="#about-story">
                        The story <ArrowUpRight size={13} />
                      </a>
                    )}
                    {details.length > 0 && (
                      <a href="#about-details">
                        At a glance <ArrowUpRight size={13} />
                      </a>
                    )}
                    {facts.length > 0 && (
                      <a href="#about-notes">
                        Margin notes <ArrowUpRight size={13} />
                      </a>
                    )}
                  </nav>
                )}
              </header>
              <div
                className={`about-spread ${!hasStory && !details.length ? "about-spread--portrait-only" : ""}`}
              >
                <aside className="about-identity">
                  <div className="about-identity-card">
                    <div className="about-identity-top">
                      <span>Independent perspective</span>
                      <span aria-hidden="true">↗</span>
                    </div>
                    <div className="about-identity-photo">
                      <PortfolioTilt src={portrait} alt={name || heading} />
                      <span className="about-photo-mark" aria-hidden="true">
                        01
                        <br />/ ME
                      </span>
                    </div>
                    {(name || profile?.tagline) && (
                      <div className="about-identity-caption">
                        {name && (
                          <p>
                            {name}
                            <span aria-hidden="true">.</span>
                          </p>
                        )}
                        {profile?.tagline && <span>{profile.tagline}</span>}
                      </div>
                    )}
                    {profile?.isAvailableForWork === true && (
                      <p className="about-availability">
                        <span aria-hidden="true" />
                        {profile.availabilityText ||
                          "Open to creative collaborations"}
                      </p>
                    )}
                  </div>
                  <div className="about-identity-actions">
                    <Link to="/contact" className="btn btn-primary">
                      Let’s talk
                      <ArrowUpRight size={17} />
                    </Link>
                    {profile?.resumeUrl && (
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        <Download size={16} />
                        View résumé
                      </a>
                    )}
                  </div>
                </aside>
                <div className="about-pages">
                  {(biography || about?.subheading) && (
                    <SectionReveal>
                      <section id="about-story" className="about-story">
                        <p className="eyebrow">01 / In my own words</p>
                        {about?.subheading && <h2>{about.subheading}</h2>}
                        {biography && (
                          <div className="about-story-body">
                            <RichContent content={biography} />
                          </div>
                        )}
                        <p className="about-story-signoff">
                          <span aria-hidden="true">↳</span>
                          {name
                            ? `A perspective by ${name}.`
                            : "The perspective behind the portfolio."}
                        </p>
                      </section>
                    </SectionReveal>
                  )}
                  {details.length > 0 && (
                    <SectionReveal>
                      <section id="about-details" className="about-details">
                        <div className="about-block-heading">
                          <p className="eyebrow">02 / At a glance</p>
                          <span>
                            {String(details.length).padStart(2, "0")} details
                          </span>
                        </div>
                        <dl>
                          {details.map((detail, index) => {
                            const Icon =
                              detailIcons[detail.key.toLowerCase().trim()] ||
                              ArrowUpRight;
                            return (
                              <div key={`${detail.key}-${index}`}>
                                <dt>
                                  <Icon size={14} />
                                  {detail.key}
                                </dt>
                                <dd>
                                  <DetailValue detail={detail} />
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                      </section>
                    </SectionReveal>
                  )}
                </div>
              </div>
              {highlights.length > 0 && (
                <SectionReveal>
                  <section className="about-proof" aria-label="Highlights">
                    <div className="about-proof-heading">
                      <p className="eyebrow">A few things I’m proud of</p>
                      <span>Small details. Real progress.</span>
                    </div>
                    <dl>
                      {highlights.map((item, index) => (
                        <div key={`${item.label}-${index}`}>
                          <dt>{item.label}</dt>
                          <dd>{item.value}</dd>
                          {item.icon && (
                            <span
                              className="about-proof-icon"
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                          )}
                          <span
                            className="about-proof-index"
                            aria-hidden="true"
                          >
                            /{String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      ))}
                    </dl>
                  </section>
                </SectionReveal>
              )}
              {facts.length > 0 && (
                <SectionReveal>
                  <PersonalNotes facts={facts} />
                </SectionReveal>
              )}
              <SectionReveal>
                <section className="about-next-chapter">
                  <div>
                    <p className="eyebrow">Enough about me</p>
                    <h2>
                      What are you
                      <br />
                      <span>imagining next?</span>
                    </h2>
                  </div>
                  <Link to="/contact" className="btn btn-primary">
                    Tell me about it
                    <ArrowUpRight size={18} />
                  </Link>
                </section>
              </SectionReveal>
            </>
          )}
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
