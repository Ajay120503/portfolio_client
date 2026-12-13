import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X, Code2 } from "lucide-react";
import { useProfile, useSettings } from "../../hooks/usePortfolioData";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: profile } = useProfile();
  const { data: settings } = useSettings();
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  const links = settings?.navLinks?.length
    ? [...settings.navLinks].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Projects", href: "/projects" },
        { label: "Skills", href: "/skills" },
        { label: "Blog", href: "/blog" },
      ];
  return (
    <header className="site-nav">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-black focus:p-3"
      >
        Skip to content
      </a>
      <div className="site-nav-inner">
        <Link to="/" className="site-brand">
          <span>
            <Code2 size={22} />
          </span>
          <span className="site-brand-name">
            {profile?.fullName || "Portfolio"}
          </span>
          <span className="text-primary">.</span>
        </Link>
        <nav
          id="public-navigation"
          aria-label="Main navigation"
          className={`site-links ${open ? "is-open" : ""}`}
        >
          {links.map((link) => (
            <NavLink
              key={`${link.href}-${link.label}`}
              to={link.href || "/"}
              end={link.href === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link
          to="/contact"
          className="btn btn-primary btn-sm hidden sm:inline-flex"
        >
          Let’s talk <ArrowUpRight size={16} />
        </Link>
        <button
          className="btn btn-ghost btn-sm lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="public-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
