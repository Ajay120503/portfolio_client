import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Quote, Star, ArrowUpRight } from "lucide-react";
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
    (item) =>
      item?.message?.trim() && item?.name?.trim() && item.isVisible !== false,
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
          <div className="feedback-wall">
            <div className="feedback-ledger">
              <p>
                <span>{String(items.length).padStart(2, "0")}</span> voices
                behind the work
              </p>
              <span>Real collaborations. Personal perspectives.</span>
            </div>
            {items.map((item, index) => {
              const rating = Number(item.rating);
              const hasRating =
                Number.isFinite(rating) && rating >= 1 && rating <= 5;
              return (
                <SectionReveal
                  key={item._id || index}
                  className={
                    index === 0 ? "feedback-spotlight" : "feedback-note"
                  }
                  delay={Math.min(index * 0.04, 0.16)}
                >
                  <figure className="feedback-card">
                    <div className="feedback-card-top">
                      <p>
                        {index === 0
                          ? "In their words"
                          : "A note from the collaboration"}
                      </p>
                      <span>/{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <Quote
                      size={index === 0 ? 56 : 32}
                      strokeWidth={1}
                      className="feedback-quote-mark"
                      aria-hidden="true"
                    />
                    <blockquote>{item.message}</blockquote>
                    <figcaption className="feedback-signature">
                      <div className="feedback-person">
                        {item.avatar?.url ? (
                          <img src={item.avatar.url} alt="" loading="lazy" />
                        ) : (
                          <span className="feedback-avatar" aria-hidden="true">
                            {item.name[0]}
                          </span>
                        )}
                        <div>
                          <p>{item.name}</p>
                          {(item.role || item.company) && (
                            <span>
                              {[item.role, item.company]
                                .filter(Boolean)
                                .join(" / ")}
                            </span>
                          )}
                        </div>
                      </div>
                      {hasRating && (
                        <span
                          className="feedback-rating"
                          role="img"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={13}
                              fill={n <= rating ? "currentColor" : "none"}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </SectionReveal>
              );
            })}
            <div className="feedback-colophon">
              <span aria-hidden="true">↗</span>
              <div>
                <p className="eyebrow">Good work starts with a conversation</p>
                <h3>Your idea could be the next story.</h3>
                <Link to="/contact" className="btn btn-outline">
                  Start a conversation
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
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
