import { Helmet, HelmetProvider } from "react-helmet-async";
import { Quote, Star } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import CollectionState from "../../components/ui/CollectionState";
import { useSettings, useTestimonials } from "../../hooks/usePortfolioData";
export function TestimonialsSection({
  hideWhenEmpty = false,
  showHero = false,
}) {
  const { data, isPending, isError, refetch } = useTestimonials();
  const items = (Array.isArray(data) ? data : []).filter(
    (item) => item?.message?.trim() && item?.name?.trim(),
  );
  if (hideWhenEmpty && !isPending && !items.length) return null;
  return (
    <section id="testimonials" className="public-section">
      <div className="public-container">
        <PublicSectionHeading
          as={showHero ? "h1" : "h2"}
          kicker="04 / Good words"
          title="The work matters."
          accent="So does the experience."
          description="A few words from the people on the other side of the collaboration."
        />
        {!items.length ? (
          <CollectionState
            pending={isPending}
            error={isError}
            onRetry={refetch}
            empty="Client feedback will appear here when available."
          />
        ) : (
          <div className="testimonials-editorial">
            {items.map((item, index) => (
              <SectionReveal
                key={item._id}
                className={index === 0 ? "testimonial-featured" : ""}
                delay={Math.min(index * 0.06, 0.2)}
              >
                <figure className="quote-card">
                  <div className="quote-card-top">
                    <Quote size={index === 0 ? 44 : 28} strokeWidth={1} />
                    <span
                      role="img"
                      aria-label={`${item.rating || 5} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={12}
                          fill={
                            n <= (item.rating || 5) ? "currentColor" : "none"
                          }
                        />
                      ))}
                    </span>
                  </div>
                  <blockquote>{item.message}</blockquote>
                  <figcaption>
                    {item.avatar?.url ? (
                      <img src={item.avatar.url} alt="" loading="lazy" />
                    ) : (
                      <span className="quote-avatar" aria-hidden="true">
                        {item.name[0]}
                      </span>
                    )}
                    <div>
                      <p>{item.name}</p>
                      <span>
                        {[item.role, item.company].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                    <span className="quote-number">
                      /{String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              </SectionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export default function Testimonials() {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Testimonials | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <TestimonialsSection showHero />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
