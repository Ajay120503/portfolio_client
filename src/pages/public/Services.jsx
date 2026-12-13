import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { ArrowUpRight, Check, Code2 } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useServices, useSettings } from "../../hooks/usePortfolioData";
import { SkeletonCard } from "../../components/ui/Loader";
export function ServicesSection({ showHero = true, showCta = true }) {
  const { data: services = [], isPending, isError, refetch } = useServices();
  return (
    <section className="public-section">
      <div className="public-container">
        <p className="eyebrow mb-4">What I can help with</p>
        <h1 className={showHero ? "public-title" : "text-4xl font-bold"}>
          Built around <span className="text-primary">your idea.</span>
        </h1>
        <p className="mt-5 mb-10 text-base-content/55 max-w-xl leading-relaxed">
          Thoughtful design and dependable development, from an early concept to
          a finished experience.
        </p>
        {isError ? (
          <div role="alert">
            Services couldn’t load.{" "}
            <button
              className="btn btn-sm btn-outline"
              onClick={() => refetch()}
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {isPending
              ? [1, 2, 3].map((n) => <SkeletonCard key={n} />)
              : services.map((service) => (
                  <motion.article
                    key={service._id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="public-card public-card-hover p-7 rounded-xl flex flex-col"
                  >
                    <Code2 className="text-primary mb-8" size={28} />
                    <h2 className="text-xl font-bold mb-3">{service.title}</h2>
                    <p className="text-sm text-base-content/55 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features?.map((feature, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <Check
                            size={16}
                            className="text-primary shrink-0 mt-0.5"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5 border-t border-base-300 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-primary">
                        {service.price || "Let’s discuss"}
                      </span>
                      <Link
                        to="/contact"
                        aria-label={`Discuss ${service.title}`}
                        className="btn btn-sm btn-outline"
                      >
                        Get in touch
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </motion.article>
                ))}
          </div>
        )}
        {!isPending && !isError && !services.length && (
          <p className="text-base-content/50">
            Have a project in mind? Get in touch to discuss it.
          </p>
        )}
        {showCta && (
          <div className="border border-primary rounded-xl p-8 mt-12 flex flex-wrap gap-5 justify-between items-center">
            <div>
              <h2 className="font-bold text-2xl">
                Something different in mind?
              </h2>
              <p className="text-sm text-base-content/55 mt-2">
                Every great collaboration starts with a conversation.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Let’s talk
              <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
export default function Services() {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Services | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <ServicesSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
