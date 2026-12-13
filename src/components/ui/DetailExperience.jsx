import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Share2 } from "lucide-react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import PublicSectionHeading from "./PublicSectionHeading";
import RichContent from "./RichContent";
import AsyncButton from "./AsyncButton";

export function DetailShell({ children }) {
  return (
    <div className="public-page detail-page min-h-screen">
      <Navbar />
      <main id="main-content" className="public-section">
        <div className="public-container">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
export function DetailState({ pending, error, onRetry, back, label }) {
  return (
    <DetailShell>
      <Link className="detail-back" to={back}>
        <ArrowLeft size={16} />
        Back to {label}
      </Link>
      {pending ? (
        <div
          className="detail-skeleton"
          role="status"
          aria-label={`Loading ${label}`}
        >
          <div className="skeleton h-5 w-32" />
          <div className="skeleton h-20 w-3/4" />
          <div className="skeleton aspect-video w-full" />
        </div>
      ) : (
        <div className="detail-empty">
          <PublicSectionHeading
            as="h1"
            kicker={label}
            title={
              error ? "A pause in the connection." : "This page isn’t here."
            }
            description={
              error
                ? "The content couldn’t load. Try again in a moment."
                : "It may have moved or is no longer published."
            }
          />
          {error && (
            <button className="btn btn-primary" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      )}
    </DetailShell>
  );
}
export function SharePage({ title }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const share = async () => {
    setBusy(true);
    setMessage("");
    try {
      if (navigator.share)
        await navigator.share({ title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Link copied.");
      }
    } catch (error) {
      if (error.name !== "AbortError")
        setMessage(
          "Couldn’t share the link. You can copy the address from your browser.",
        );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="detail-share">
      <AsyncButton
        className="btn-outline btn-sm"
        onClick={share}
        busy={busy}
        busyLabel="Sharing…"
        icon={<Share2 size={15} />}
      >
        Share this page
      </AsyncButton>
      <p role="status">{message}</p>
    </div>
  );
}
export function ReadingContent({ content, label = "In this article" }) {
  const ref = useRef(null);
  const prefix = useId().replace(/:/g, "");
  const [outline, setOutline] = useState([]);
  useEffect(() => {
    const headings = Array.from(ref.current?.querySelectorAll("h2, h3") || []);
    setOutline(
      headings
        .filter((node) => node.textContent.trim())
        .map((node, index) => {
          node.id = `${prefix}-section-${index}`;
          return { id: node.id, text: node.textContent, level: node.tagName };
        }),
    );
  }, [content, prefix]);
  return (
    <div
      className={`reading-layout ${outline.length ? "" : "reading-layout--simple"}`}
    >
      {!!outline.length && (
        <aside className="reading-rail">
          <details open>
            <summary>{label}</summary>
            <nav aria-label={label}>
              {outline.map((heading, index) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className={heading.level === "H3" ? "reading-subheading" : ""}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {heading.text}
                </a>
              ))}
            </nav>
          </details>
        </aside>
      )}
      <div ref={ref} className="reading-body">
        <RichContent content={content} />
      </div>
    </div>
  );
}
export function DetailEnd({
  title = "Have something in mind?",
  description = "Let’s give your next idea a thoughtful place to start.",
  back,
  label,
}) {
  return (
    <footer className="detail-end">
      <div>
        <p className="eyebrow">The next chapter</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="detail-end-actions">
        <Link className="btn btn-primary" to="/contact">
          Let’s talk
          <ArrowUpRight size={17} />
        </Link>
        <Link className="btn btn-outline" to={back}>
          {label}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </footer>
  );
}
