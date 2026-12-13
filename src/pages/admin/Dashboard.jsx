import AsyncButton from "../../components/ui/AsyncButton";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FolderOpen,
  BookOpen,
  MessageSquare,
  Zap,
  User,
  Settings,
  RefreshCw,
  Plus,
  Inbox,
} from "lucide-react";
import { useDashboardStats } from "../../hooks/usePortfolioData";

export default function Dashboard() {
  const {
    data: stats,
    isPending,
    isError,
    refetch,
    isFetching,
    dataUpdatedAt,
  } = useDashboardStats();
  const cards = [
    ["Projects", stats?.totalProjects, FolderOpen, "projects"],
    ["Published articles", stats?.totalBlogs, BookOpen, "blog"],
    ["Unread messages", stats?.unreadMessages, MessageSquare, "messages"],
    ["Skills", stats?.totalSkills, Zap, "skills"],
  ];
  const actions = [
    [
      "Edit your profile",
      "Keep your introduction and contact details current.",
      "profile",
      User,
    ],
    [
      "Manage projects",
      "Showcase your latest work and case studies.",
      "projects",
      FolderOpen,
    ],
    [
      "Write an article",
      "Share ideas, notes, and things you have learned.",
      "blog",
      BookOpen,
    ],
    [
      "Site settings",
      "Manage navigation, search metadata, and site details.",
      "settings",
      Settings,
    ],
  ];
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="eyebrow mb-3">Your portfolio, at a glance</p>
          <h1 className="text-3xl font-bold tracking-tight">
            Workspace overview<span className="text-primary">.</span>
          </h1>
          <p className="text-sm text-base-content/65 mt-2">
            A clear view of your content and the people reaching out.
          </p>
        </div>
        <AsyncButton
          onClick={() => refetch()}
          busy={isFetching}
          busyLabel="Updating…"
          icon={<RefreshCw size={14} />}
          className="btn-outline btn-sm"
        >
          Refresh
        </AsyncButton>
      </div>
      {isError && (
        <div role="alert" className="border border-primary rounded-lg p-5">
          <p className="font-semibold">Dashboard data could not be loaded.</p>
          <p className="text-sm mt-1">
            Check your connection and use Refresh to try again.
          </p>
        </div>
      )}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map(([label, value, Icon, path], i) => (
          <Link
            key={label}
            to={`/admin/${path}`}
            className={`rounded-xl border p-5 ${i === 0 ? "border-primary bg-primary text-black" : "border-base-300"}`}
          >
            <div className="flex justify-between items-center mb-7">
              <Icon size={20} />
              <ArrowUpRight size={17} />
            </div>
            <p className="text-4xl font-bold tracking-tight">
              {isPending ? "…" : isError ? "—" : (value ?? 0)}
            </p>
            <p
              className={`text-xs mt-2 ${i === 0 ? "text-black/80" : "text-base-content/65"}`}
            >
              {label}
            </p>
          </Link>
        ))}
      </div>
      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-6">
        <section className="admin-surface rounded-xl">
          <div className="p-5 border-b border-base-300 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Latest messages</h2>
              <p className="text-xs text-base-content/65 mt-1">
                Conversations start here.
              </p>
            </div>
            <Link to="/admin/messages" className="btn btn-ghost btn-sm">
              Open inbox
              <ArrowUpRight size={15} />
            </Link>
          </div>
          {isPending ? (
            <p className="p-8 text-sm" role="status">
              Loading messages…
            </p>
          ) : stats?.recentMessages?.length ? (
            <div>
              {stats.recentMessages.map((msg) => (
                <Link
                  key={msg._id}
                  to="/admin/messages"
                  className="flex items-start gap-3 p-5 border-b last:border-0 border-base-300 hover:bg-primary/5"
                >
                  <span className="w-10 h-10 border border-base-300 rounded-full grid place-items-center text-primary shrink-0">
                    {msg.name?.[0]?.toUpperCase() || "?"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold text-sm truncate">
                        {msg.name}
                      </p>
                      <span className="text-xs text-base-content/65 shrink-0">
                        {new Date(msg.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <p className="truncate text-sm text-base-content/65 mt-1">
                      {msg.subject}
                    </p>
                    {!msg.isRead && (
                      <span className="text-primary text-xs mt-2 inline-block">
                        ● Unread
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 px-5 text-center">
              <Inbox size={30} className="mx-auto text-primary mb-4" />
              <p className="font-semibold">
                {isError ? "Messages unavailable" : "Your inbox is clear"}
              </p>
              <p className="text-sm text-base-content/65 mt-2">
                {isError
                  ? "Refresh to reconnect to your portfolio."
                  : "Messages from your contact form will appear here."}
              </p>
            </div>
          )}
        </section>
        <section className="admin-surface rounded-xl p-5">
          <h2 className="font-semibold mb-1">Make it yours</h2>
          <p className="text-xs text-base-content/65 mb-6">
            Pick up where you left off.
          </p>
          <div className="space-y-2">
            {actions.map(([label, desc, path, Icon]) => (
              <Link
                key={path}
                to={`/admin/${path}`}
                className="flex items-center gap-3 rounded-lg border border-base-300 p-4 hover:border-primary"
              >
                <Icon size={18} className="text-primary shrink-0" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{label}</p>
                  <p className="text-xs text-base-content/65 mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
                <Plus size={15} />
              </Link>
            ))}
          </div>
        </section>
      </div>
      <p className="text-xs text-base-content/65">
        {dataUpdatedAt
          ? `Last synced at ${new Date(dataUpdatedAt).toLocaleTimeString()}. Changes refresh automatically.`
          : "Connecting to your portfolio…"}
      </p>
    </div>
  );
}
