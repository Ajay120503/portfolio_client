import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  ArrowUpRight,
  Braces,
  Server,
  Database,
  Wrench,
  Smartphone,
  Layers,
  Terminal,
  Workflow,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useSettings, useSkills } from "../../hooks/usePortfolioData";
import { SkeletonCard } from "../../components/ui/Loader";
const categoryIcons = {
  Frontend: Braces,
  Backend: Server,
  Database,
  Tools: Wrench,
  Mobile: Smartphone,
  DevOps: Workflow,
  Languages: Terminal,
  Other: Layers,
};

export function SkillsSection({ showHero = true }) {
  const { data: skills = [], isPending, isError, refetch } = useSkills();
  const [category, setCategory] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const categories = [
    ...new Set(skills.map((skill) => skill.category || "Other")),
  ];
  const currentCategory = categories.includes(category)
    ? category
    : categories[0];
  const visible = skills.filter(
    (skill) => (skill.category || "Other") === currentCategory,
  );
  const selected =
    visible.find((skill) => skill._id === selectedId) || visible[0];
  const Icon = categoryIcons[currentCategory] || Layers;
  return (
    <section className="public-section stack-section" id="skills">
      <div className="public-container">
        <div className="stack-heading">
          <div>
            <p className="eyebrow mb-4">02 / The working stack</p>
            <h2
              className={
                showHero
                  ? "public-title"
                  : "text-4xl md:text-5xl font-bold tracking-tight"
              }
            >
              My stack.
              <br />
              <span className="text-primary">Your next idea.</span>
            </h2>
          </div>
          <p>
            From what you see to what makes it work. Explore the technologies I
            bring to every build.
          </p>
        </div>
        {isPending ? (
          <div className="grid md:grid-cols-3 gap-4 mt-10">
            {[1, 2, 3].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : isError ? (
          <div role="alert" className="public-card p-6 mt-8">
            The stack couldn’t load.{" "}
            <button
              className="btn btn-sm btn-outline ml-2"
              onClick={() => refetch()}
            >
              Try again
            </button>
          </div>
        ) : skills.length ? (
          <div className="stack-explorer">
            <div
              className="stack-categories"
              aria-label="Technology categories"
            >
              {categories.map((item, index) => {
                const CategoryIcon = categoryIcons[item] || Layers;
                return (
                  <button
                    type="button"
                    key={item}
                    aria-pressed={item === currentCategory}
                    onClick={() => {
                      setCategory(item);
                      setSelectedId(null);
                    }}
                    className={item === currentCategory ? "is-active" : ""}
                  >
                    <span className="stack-category-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <CategoryIcon size={19} />
                    <span className="flex-1 text-left">{item}</span>
                    <small>
                      {
                        skills.filter(
                          (skill) => (skill.category || "Other") === item,
                        ).length
                      }
                    </small>
                    <ArrowUpRight size={17} />
                  </button>
                );
              })}
              <div className="stack-total">
                <span className="eyebrow">Always learning</span>
                <p>
                  {skills.length}
                  <span>
                    technologies
                    <br />
                    and counting.
                  </span>
                </p>
              </div>
            </div>
            <div className="stack-workbench">
              <div className="stack-workbench-top">
                <span>
                  <i /> STACK EXPLORER
                </span>
                <span>
                  {currentCategory} / {String(visible.length).padStart(2, "0")}
                </span>
              </div>
              <div className="stack-feature">
                <div className="stack-orbit" aria-hidden="true">
                  <span />
                  <span />
                  <Icon size={52} strokeWidth={1.1} />
                </div>
                <div className="min-w-0">
                  <p className="eyebrow">In my toolkit</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.h3
                      key={selected?._id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                    >
                      {selected?.name}
                    </motion.h3>
                  </AnimatePresence>
                  <p className="stack-proficiency">
                    Proficiency{" "}
                    <strong>
                      {selected?.percentage ?? 0}
                      <small>%</small>
                    </strong>
                  </p>
                </div>
              </div>
              <div
                className="stack-skills"
                aria-label={`${currentCategory} technologies`}
              >
                {visible.map((skill) => (
                  <button
                    type="button"
                    key={skill._id}
                    onClick={() => setSelectedId(skill._id)}
                    aria-pressed={selected?._id === skill._id}
                    data-cursor="view"
                  >
                    <span className="stack-skill-monogram" aria-hidden="true">
                      {skill.name.slice(0, 2)}
                    </span>
                    <span>{skill.name}</span>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
              </div>
              <div className="stack-workbench-bottom">
                <span>Pick a technology to explore</span>
                <span>Built to keep evolving ↗</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="public-card rounded-lg p-8 mt-10 text-base-content/55">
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
