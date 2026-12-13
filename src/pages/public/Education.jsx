import { Helmet, HelmetProvider } from "react-helmet-async";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import CollectionState from "../../components/ui/CollectionState";
import { useEducation, useSettings } from "../../hooks/usePortfolioData";
export function EducationSection({ hideWhenEmpty = false, showHero = false }) {
  const { data, isPending, isError, refetch } = useEducation();
  const items = (Array.isArray(data) ? data : data?.data || []).filter(
    (item) => item?.institution?.trim() && item?.degree?.trim(),
  );
  if (hideWhenEmpty && !isPending && !items.length) return null;
  return (
    <section id="education" className="public-section">
      <div className="public-container">
        <PublicSectionHeading
          as={showHero ? "h1" : "h2"}
          kicker="06 / Foundations"
          title="Curiosity."
          accent="A solid foundation."
          description="The learning, disciplines, and experiences behind the work."
        />
        {!items.length ? (
          <CollectionState
            pending={isPending}
            error={isError}
            onRetry={refetch}
            empty="Education details will appear here when available."
          />
        ) : (
          <div className="education-editorial">
            {items.map((item, index) => (
              <SectionReveal key={item._id} delay={Math.min(index * 0.06, 0.2)}>
                <article className="education-entry">
                  <div className="education-entry-top">
                    <span className="eyebrow">
                      {item.startYear} —{" "}
                      {item.isCurrent ? "Present" : item.endYear || "Completed"}
                    </span>
                    <GraduationCap size={30} strokeWidth={1.2} />
                  </div>
                  <h3>{item.degree}</h3>
                  {item.field && (
                    <p className="education-field">{item.field}</p>
                  )}
                  <div className="education-institution">
                    {item.logo?.url && (
                      <img src={item.logo.url} alt="" loading="lazy" />
                    )}
                    <span>{item.institution}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  {item.grade && (
                    <p className="education-grade">{item.grade}</p>
                  )}
                  {item.description && (
                    <p className="education-description">{item.description}</p>
                  )}
                </article>
              </SectionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export default function Education() {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Education | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <EducationSection showHero />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
