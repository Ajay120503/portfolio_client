import { useEffect, useState } from "react";
import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  User,
  Info,
  Zap,
  Briefcase,
  GraduationCap,
  FolderOpen,
  SquarePen,
  Wrench,
  Star,
  BookOpen,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useDashboardStats } from "../../hooks/usePortfolioData";

const groups = [
  [
    "Workspace",
    [
      ["", "Overview", LayoutDashboard],
      ["messages", "Inbox", MessageSquare],
    ],
  ],
  [
    "Portfolio",
    [
      ["profile", "Profile", User],
      ["about", "About", Info],
      ["projects", "Projects", FolderOpen],
      ["skills", "Skills", Zap],
      ["experience", "Experience", Briefcase],
      ["education", "Education", GraduationCap],
    ],
  ],
  [
    "Content",
    [
      ["services", "Services", Wrench],
      ["testimonials", "Testimonials", Star],
      ["blog", "Articles", BookOpen],
      ["edits", "Creative edits", SquarePen],
    ],
  ],
  ["Configuration", [["settings", "Site settings", Settings]]],
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { data: stats } = useDashboardStats();
  const location = useLocation();
  const section =
    groups
      .flatMap(([, links]) => links)
      .find(
        ([path]) => location.pathname === `/admin${path ? `/${path}` : ""}`,
      )?.[1] || "Workspace";
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = previous;
    };
  }, [open]);
  return (
    <div className="admin-shell">
      {open && (
        <button
          className="admin-backdrop"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        id="admin-navigation"
        className={`admin-sidebar ${open ? "is-open" : ""}`}
        aria-label="Admin navigation"
      >
        <div className="admin-brand flex items-center justify-between">
          <Link to="/admin">
            <span className="text-primary font-black text-xl tracking-tight">
              PORTFOLIO<span className="text-base-content/65"> /</span>
            </span>
            <span className="block text-xs text-base-content/65 mt-1">
              Content workspace
            </span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="btn btn-ghost btn-sm admin-mobile-toggle"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        <nav>
          {groups.map(([label, links]) => (
            <div key={label}>
              <p className="admin-nav-label">{label}</p>
              {links.map(([path, title, Icon]) => (
                <NavLink
                  key={path}
                  end
                  to={`/admin${path ? `/${path}` : ""}`}
                  className="admin-nav-link"
                >
                  <Icon size={17} />
                  <span className="flex-1">{title}</span>
                  {path === "messages" && stats?.unreadMessages > 0 && (
                    <span className="text-xs font-bold">
                      {stats.unreadMessages}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-base-300 space-y-2">
          <Link to="/" target="_blank" className="admin-nav-link">
            <ExternalLink size={16} />
            View portfolio
            <ArrowUpRight size={14} className="ml-auto" />
          </Link>
          <button onClick={logout} className="admin-nav-link w-full">
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="flex items-center gap-3">
            <button
              className="btn btn-ghost btn-sm admin-mobile-toggle"
              aria-label="Open navigation"
              aria-expanded={open}
              aria-controls="admin-navigation"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} />
            </button>
            <p className="text-sm">
              <span className="text-base-content/65">Workspace / </span>
              {section}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/messages"
              aria-label={`Inbox, ${stats?.unreadMessages || 0} unread messages`}
              className="btn btn-ghost btn-sm"
            >
              <MessageSquare size={17} />
              <span>{stats?.unreadMessages || 0}</span>
            </Link>
            <div className="border-l border-base-300 pl-4 text-sm">
              <p className="font-semibold">{admin?.name || "Administrator"}</p>
              <p className="text-xs text-base-content/65">Portfolio admin</p>
            </div>
          </div>
        </header>
        <main id="main-content" className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
