import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Code2 } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useSettings, useSkills } from "../../hooks/usePortfolioData";
import { SkeletonCard } from "../../components/ui/Loader";

export function SkillsSection({ showHero = true }) {
  const { data: skills = [], isPending, isError, refetch } = useSkills();
  const [category, setCategory] = useState("All");
  const categories = [
    "All",
    ...new Set(skills.map((skill) => skill.category).filter(Boolean)),
  ];
  const visible =
    category === "All"
      ? skills
      : skills.filter((skill) => skill.category === category);
  return (
    <section className="public-section" id="skills">
      <div className="public-container">
        <p className="eyebrow mb-4">02 / Toolkit</p>
        <h2
          className={
            showHero
              ? "public-title"
              : "text-4xl md:text-5xl font-bold tracking-tight"
          }
        >
          The tools behind <span className="text-primary">the craft.</span>
        </h2>
        <p className="text-base-content/55 mt-5 max-w-xl leading-relaxed">
          A practical toolkit for bringing ideas to life, from the first
          interface to the systems behind it.
        </p>
        <div className="flex flex-wrap gap-2 my-8" aria-label="Filter skills">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={item === category}
              className={`btn btn-sm ${item === category ? "btn-primary" : "btn-outline"}`}
            >
              {item}
            </button>
          ))}
        </div>
        {isError ? (
          <div role="alert">
            Skills couldn’t load.{" "}
            <button
              className="btn btn-sm btn-outline"
              onClick={() => refetch()}
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {isPending
              ? [1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)
              : visible.map((skill) => (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                    key={skill._id}
                    className="public-card rounded-xl p-5"
                  >
                    <Code2 size={23} className="text-primary mb-6" />
                    <p className="text-xs text-base-content/40 mb-2">
                      {skill.category}
                    </p>
                    <h3 className="font-bold">{skill.name}</h3>
                    <div className="flex justify-between text-xs mt-5 mb-2 text-base-content/50">
                      <span>Proficiency</span>
                      <span>{skill.percentage}%</span>
                    </div>
                    <progress
                      className="progress progress-primary w-full h-1"
                      value={skill.percentage}
                      max="100"
                      aria-label={`${skill.name} proficiency`}
                    />
                  </motion.div>
                ))}
          </div>
        )}
        {!isPending && !isError && !visible.length && (
          <p className="text-base-content/50 py-8">
            The toolkit is being updated. Check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
export default function Skills() {
  const { data: settings } = useSettings();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Skills | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <SkillsSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
