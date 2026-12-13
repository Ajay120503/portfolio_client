import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
  Globe,
} from "lucide-react";
import { useProfile, useSettings } from "../../hooks/usePortfolioData";
const icons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  website: Globe,
};
export default function Footer() {
  const { data: profile } = useProfile();
  const { data: settings } = useSettings();
  return (
    <footer className="site-footer border-t border-base-300 px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-end gap-8 pb-12">
          <div>
            <p className="eyebrow mb-4">Have something in mind?</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Let’s make it <span className="text-primary">happen.</span>
            </h2>
            {profile?.email && (
              <a
                className="inline-block mt-5 text-sm text-base-content/65 hover:text-primary"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
            )}
          </div>
          <Link to="/contact" className="btn btn-primary">
            Start a conversation <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="flex flex-wrap justify-between gap-5 border-t border-base-300 pt-7 text-xs text-base-content/65">
          <p>
            {settings?.footerText ||
              `© ${new Date().getFullYear()} ${profile?.fullName || "Portfolio"}. Built with purpose.`}
          </p>
          <div className="footer-social-links flex gap-5">
            {Object.entries(profile?.socialLinks || {})
              .filter(([platform, url]) => url && icons[platform])
              .map(([platform, url]) => {
                const Icon = icons[platform];
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    className="hover:text-primary"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "auto"
                    : "smooth",
                })
              }
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
