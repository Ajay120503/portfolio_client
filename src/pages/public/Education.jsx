import EducationShowcase from "../../components/ui/EducationShowcase";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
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
          <EducationShowcase items={items} />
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
