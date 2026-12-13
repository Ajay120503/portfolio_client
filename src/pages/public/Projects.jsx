import { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Search, X } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import ProjectShowcase from "../../components/ui/ProjectShowcase";
import CollectionState from "../../components/ui/CollectionState";
import Pagination from "../../components/ui/Pagination";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { useProjects, useSettings } from "../../hooks/usePortfolioData";
export default function Projects() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const term = useDebouncedValue(search);
  const { data: settings } = useSettings();
  const { data, isPending, isFetching, isError, refetch } = useProjects({
    category: category === "All" ? undefined : category,
    search: term || undefined,
    page,
    limit: 12,
  });
  const projects = data?.data || [];
  const categories = [
    "All",
    ...new Set(
      (data?.categories || []).filter((item) => item && item !== "All"),
    ),
  ];
  const clear = () => {
    setCategory("All");
    setSearch("");
    setPage(1);
  };
  return (
    <HelmetProvider>
      <Helmet>
        <title>Projects | {settings?.siteTitle || "Portfolio"}</title>
      </Helmet>
      <div className="public-page min-h-screen">
        <Navbar />
        <main id="main-content">
          <section className="public-section projects-showcase-section">
            <div className="public-container">
              <PublicSectionHeading
                as="h1"
                kicker="Selected projects"
                title="A different angle."
                accent="The same attention to detail."
                description="Explore the work, open a case study, and take a closer look at the ideas behind it."
              />
              <div className="project-showcase-filters">
                <label>
                  <Search size={17} />
                  <input
                    className="input input-bordered"
                    aria-label="Search projects"
                    placeholder="Search projects, ideas, technologies…"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </label>
                <select
                  className="select select-bordered"
                  aria-label="Project category"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setPage(1);
                  }}
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                {(category !== "All" || search) && (
                  <button className="btn btn-outline" onClick={clear}>
                    <X size={15} />
                    Clear
                  </button>
                )}
              </div>
              {projects.length ? (
                <>
                  <p className="showcase-results">
                    {data?.pagination?.total ?? projects.length} projects{" "}
                    {category !== "All" && `· ${category}`}
                    {isFetching && " · Updating…"}
                  </p>
                  <ProjectShowcase
                    key={`${category}-${term}-${page}`}
                    projects={projects}
                  />
                </>
              ) : (
                <CollectionState
                  pending={isPending}
                  error={isError}
                  onRetry={refetch}
                  empty={
                    search || category !== "All"
                      ? "No projects match these filters. Try another search."
                      : "New projects will appear here when available."
                  }
                />
              )}
              <Pagination
                pagination={data?.pagination}
                page={page}
                onChange={setPage}
                busy={isFetching}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
