import { useParams, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { ArrowLeft, Clock, Eye } from "lucide-react";
import PublicSectionHeading from "../../components/ui/PublicSectionHeading";
import SectionReveal from "../../components/ui/SectionReveal";
import {
  DetailShell,
  DetailState,
  ReadingContent,
  SharePage,
  DetailEnd,
} from "../../components/ui/DetailExperience";
import { useBlogBySlug, useSettings } from "../../hooks/usePortfolioData";
export default function BlogPost() {
  const { slug } = useParams();
  const {
    data: post,
    isLoading,
    isError,
    error,
    refetch,
  } = useBlogBySlug(slug);
  const { data: settings } = useSettings();
  if (isLoading || !post)
    return (
      <DetailState
        pending={isLoading}
        error={isError && error?.response?.status !== 404}
        onRetry={refetch}
        back="/blog"
        label="articles"
      />
    );
  const date = post.publishedAt ? new Date(post.publishedAt) : null;
  const validDate = date && !Number.isNaN(date.getTime());
  return (
    <HelmetProvider>
      <Helmet>
        <title>
          {post.title} | {settings?.siteTitle || "Portfolio"}
        </title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      <DetailShell>
        <div className="detail-topline">
          <Link className="detail-back" to="/blog">
            <ArrowLeft size={16} />
            All articles
          </Link>
          <span>Field notes / {post.category || "Ideas"}</span>
        </div>
        <article className="article-journal">
          <header>
            <PublicSectionHeading
              as="h1"
              kicker={
                post.featured
                  ? "Featured article / From the journal"
                  : "From the journal"
              }
              title={post.title}
              description={post.excerpt}
              className="section-heading--detail"
            />
            <div className="article-byline">
              <div className="article-author-mark" aria-hidden="true">
                {(post.author || "Journal").charAt(0)}
              </div>
              <div>
                {post.author && <p>{post.author}</p>}
                {validDate && (
                  <time dateTime={date.toISOString()}>
                    {date.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                )}
              </div>
              <div className="article-reading-meta">
                {post.readTime > 0 && (
                  <span>
                    <Clock size={15} />
                    {post.readTime} min read
                  </span>
                )}
                <span>
                  <Eye size={15} />
                  {post.views ?? 0} views
                </span>
              </div>
            </div>
          </header>
          {post.coverImage?.url && (
            <SectionReveal>
              <figure className="detail-cover">
                <img
                  src={post.coverImage.url}
                  alt={post.title}
                  fetchPriority="high"
                />
                <figcaption>
                  <span>From the journal</span>
                  <span>{post.category}</span>
                </figcaption>
              </figure>
            </SectionReveal>
          )}
          {post.content && <ReadingContent key={slug} content={post.content} />}
          <div className="article-footnotes">
            {!!post.tags?.length && (
              <div className="detail-tags" aria-label="Article topics">
                {post.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            )}
            <SharePage title={post.title} />
          </div>
        </article>
        <DetailEnd
          title="Keep the curiosity going."
          description="Another perspective, a new idea, or a conversation of your own."
          back="/blog"
          label="More articles"
        />
      </DetailShell>
    </HelmetProvider>
  );
}
