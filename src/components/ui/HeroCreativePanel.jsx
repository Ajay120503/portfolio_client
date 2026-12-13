import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import PortfolioTilt from "./PortfolioTilt";
import { mediaPreview } from "../../lib/mediaPreview";
const ideas = [
  {
    label: "Sketch",
    title: "Every idea starts somewhere.",
    detail: "A little curiosity. A blank canvas. A fresh perspective.",
  },
  {
    label: "Shape",
    title: "Find the form. Keep the feeling.",
    detail: "Turn the rough edges into a thoughtful visual story.",
  },
  {
    label: "Share",
    title: "Make something worth sharing.",
    detail: "Give the idea a life beyond the canvas.",
  },
];
export default function HeroCreativePanel({ profile }) {
  const [active, setActive] = useState(0);
  const idea = ideas[active];
  return (
    <div className="hero-creative-panel">
      <div className="hero-portrait">
        <PortfolioTilt
          src={
            profile.avatar?.url ||
            mediaPreview(profile.fullName || profile.tagline, "PORTFOLIO")
          }
          alt={profile.fullName || "Portfolio portrait"}
          className="hero-portrait-tilt"
        />
        <span className="hero-photo-stamp">A perspective of my own ↗</span>
        <div className="hero-photo-caption">
          <span>
            {profile.isAvailableForWork
              ? profile.availabilityText || "Open to creative collaborations"
              : "The person behind the work"}
          </span>
          <ArrowUpRight size={20} />
        </div>
      </div>
      <div className="hero-idea-board">
        <div className="hero-idea-top">
          <span className="eyebrow">
            <Sparkles size={13} />
            The idea room
          </span>
          <div aria-label="Explore the creative process">
            {ideas.map((item, index) => (
              <button
                type="button"
                key={item.label}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <figure className="hero-idea-canvas">
          <figcaption aria-live="polite">
            <span className="eyebrow">0{active + 1} / A creative process</span>
            <h2>{idea.title}</h2>
            <p>{idea.detail}</p>
          </figcaption>
          <svg aria-hidden="true" viewBox="0 0 160 160" fill="none">
            {active === 0 ? (
              <>
                <circle
                  cx="80"
                  cy="80"
                  r="53"
                  stroke="currentColor"
                  strokeDasharray="3 6"
                />
                <path
                  d="m80 13 12 47 48 20-48 15-12 52-17-51-48-16 48-19Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="80" cy="80" r="7" fill="currentColor" />
              </>
            ) : active === 1 ? (
              <>
                <rect
                  x="20"
                  y="20"
                  width="120"
                  height="120"
                  rx="10"
                  stroke="currentColor"
                />
                <path d="M20 50h120M65 50v90" stroke="currentColor" />
                <rect
                  x="78"
                  y="64"
                  width="49"
                  height="34"
                  rx="5"
                  fill="currentColor"
                />
                <path
                  d="M78 112h48M78 122h33M33 66h18M33 78h18M33 90h12"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="33" cy="35" r="3" fill="currentColor" />
              </>
            ) : (
              <>
                <path
                  d="m22 78 116-52-46 112-18-45-52-15Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m74 93 64-67M30 125l20-20M47 141l12-20M15 108l20-10"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </figure>
      </div>
    </div>
  );
}
