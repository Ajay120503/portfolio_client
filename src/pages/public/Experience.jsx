import { Helmet, HelmetProvider } from "react-helmet-async";
import { Building2, ArrowUpRight, MapPin, Plus } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import RichContent from "../../components/ui/RichContent";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import CollectionState from "../../components/ui/CollectionState";
import { useExperience, useSettings } from "../../hooks/usePortfolioData";

function dateLabel(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}
export function ExperienceSection({ hideWhenEmpty = false, showHero = false }) {
  const { data, isPending, isError, refetch } = useExperience();
  const items = (Array.isArray(data) ? data : data?.data || []).filter(
    (item) => item?.role?.trim() && item?.company?.trim(),
  );
  if (hideWhenEmpty && !isPending && !items.length) return null;
  return (
    <section id="experience" className="public-section">
      <div className="public-container">
        <PublicSectionHeading
          as={showHero ? "h1" : "h2"}
          kicker="03 / Experience"
          title="A journey of"
          accent="making things work."
          description="The teams, challenges, and real-world work that shaped how I build."
        />
        {!items.length ? (
          <CollectionState
            pending={isPending}
            error={isError}
            onRetry={refetch}
            empty="Experience will appear here as the portfolio grows."
          />
        ) : (
          <ol className="career-list">
            {items.map((item, index) => (
              <li key={item._id}>
                <SectionReveal delay={Math.min(index * 0.05, 0.2)}>
                  <article className="career-entry">
                    <div className="career-date">
                      <span className="career-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p>
                        {dateLabel(item.startDate)}
                        <br />
                        <span>
                          —{" "}
                          {item.isCurrent
                            ? "Present"
                            : dateLabel(item.endDate) || "Present"}
                        </span>
                      </p>
                      {item.isCurrent && (
                        <span className="career-current">Current role ↗</span>
                      )}
                    </div>
                    <div className="career-body">
                      <div className="career-role">
                        <div>
                          <p className="eyebrow">{item.company}</p>
                          <h3>{item.role}</h3>
                        </div>
                        {item.companyLogo?.url ? (
                          <img
                            src={item.companyLogo.url}
                            alt={`${item.company} logo`}
                            loading="lazy"
                          />
                        ) : (
                          <Building2
                            size={30}
                            className="text-primary shrink-0"
                            strokeWidth={1.2}
                          />
                        )}
                      </div>
                      {item.location && (
                        <p className="career-location">
                          <MapPin size={13} />
                          {item.location}
                        </p>
                      )}
                      {!!item.technologies?.length && (
                        <div className="career-technologies">
                          {item.technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      )}
                      {item.description && (
                        <details className="career-details">
                          <summary>
                            Inside the role <Plus size={16} />
                          </summary>
                          <div>
                            <RichContent content={item.description} />
                          </div>
                        </details>
                      )}
                    </div>
                  </article>
                </SectionReveal>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
export default function Experience() {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Experience | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <ExperienceSection showHero />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
