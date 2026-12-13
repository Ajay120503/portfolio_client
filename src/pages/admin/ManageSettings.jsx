import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";


import {
  Save,
  Plus,
  Trash2,
  Settings,
  Palette,
  Globe,
  Search,
  Link2,
  Sparkles,
  ShieldAlert,
  Menu,
  X,
} from "lucide-react";

import { settingsAPI } from "../../api";
import { useSettings } from "../../hooks/usePortfolioData";

const fontOptions = [
  { value: "inter", label: "Inter" },
  { value: "system", label: "System UI" },
  { value: "poppins", label: "Poppins" },
  { value: "manrope", label: "Manrope" },
  { value: "serif", label: "Editorial Serif" },
  { value: "outfit", label: "Outfit" },
  { value: "dm-sans", label: "DM Sans" },
  { value: "plus-jakarta", label: "Plus Jakarta Sans" },
  { value: "space-grotesk", label: "Space Grotesk" },
  { value: "sora", label: "Sora" },
  { value: "nunito", label: "Nunito" },
  { value: "raleway", label: "Raleway" },
  { value: "josefin", label: "Josefin Sans" },
  { value: "mono", label: "JetBrains Mono" },
];

const fontStacks = {
  inter: "Inter, ui-sans-serif, system-ui, sans-serif",
  system:
    'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  poppins: "Poppins, Inter, ui-sans-serif, sans-serif",
  manrope: "Manrope, Inter, ui-sans-serif, sans-serif",
  serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
  outfit: '"Outfit", Inter, ui-sans-serif, sans-serif',
  "dm-sans": '"DM Sans", Inter, ui-sans-serif, sans-serif',
  "plus-jakarta": '"Plus Jakarta Sans", Inter, ui-sans-serif, sans-serif',
  "space-grotesk": '"Space Grotesk", Inter, ui-sans-serif, sans-serif',
  sora: '"Sora", Inter, ui-sans-serif, sans-serif',
  nunito: '"Nunito", Inter, ui-sans-serif, sans-serif',
  raleway: '"Raleway", Inter, ui-sans-serif, sans-serif',
  josefin: '"Josefin Sans", Inter, ui-sans-serif, sans-serif',
  mono: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
};

const ManageSettings = () => {
  const { data: settings, isLoading } = useSettings();
  const queryClient = useQueryClient();

  const [saving, setSaving] = useState(false);
  const [navLinks, setNavLinks] = useState([]);

  const { register, handleSubmit, reset, watch } = useForm();
  useEffect(() => {
    if (settings) {
      reset({
        siteTitle: settings.siteTitle || "",
        siteDescription: settings.siteDescription || "",
        themeColor: "#e4ff43",
        footerText: settings.footerText || "",
        googleAnalyticsId: settings.googleAnalyticsId || "",
        maintenanceMode: settings.maintenanceMode || false,
        fontFamily: settings.fontFamily || "inter",
        defaultTheme: "black",
        seoMeta: {
          title: settings.seoMeta?.title || "",
          description: settings.seoMeta?.description || "",
          keywords: settings.seoMeta?.keywords || "",
        },
      });
      setNavLinks(settings.navLinks || []);
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = {
        ...data,
        defaultTheme: "black",
        themeColor: "#e4ff43",
        navLinks,
        seoMeta: {
          title: data.seoMeta?.title || "",
          description: data.seoMeta?.description || "",
          keywords: data.seoMeta?.keywords || "",
        },
      };

      await settingsAPI.update(payload);
      await queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Settings saved successfully!");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const addNavLink = () => {
    setNavLinks([...navLinks, { label: "", href: "", order: navLinks.length }]);
  };

  const removeNavLink = (i) => {
    setNavLinks(navLinks.filter((_, idx) => idx !== i));
  };

  const updateNavLink = (i, field, value) => {
    const updated = [...navLinks];
    updated[i] = { ...updated[i], [field]: value };
    setNavLinks(updated);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-24">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black bg-primary/10   bg-clip-text text-transparent flex items-center gap-2">
            <Settings className="text-primary" size={28} />
            Site Settings
          </h2>
          <p className="text-base-content/60 mt-1 text-sm">
            Customize your portfolio appearance and behavior
          </p>
        </div>
        <div className="badge badge-primary badge-lg gap-2 px-4 py-3 shadow-md">
          <Sparkles size={14} />
          Admin Panel
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* GENERAL SETTINGS */}
        <div className="card admin-surface rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">General Settings</h3>
              <p className="text-sm text-base-content/60">
                Main website information
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Site Title</span>
                </label>
                <input
                  {...register("siteTitle")}
                  className="input input-bordered rounded-xl"
                  placeholder="My Portfolio"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Default Theme</span>
                </label>
                <p className="input flex items-center text-sm">Dark · Black & lemon</p>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Site Description</span>
              </label>
              <textarea
                {...register("siteDescription")}
                rows={3}
                className="textarea textarea-bordered rounded-xl"
                placeholder="Describe your portfolio..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Footer Text</span>
                </label>
                <input
                  {...register("footerText")}
                  className="input input-bordered rounded-xl"
                  placeholder="© 2026 Your Name"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Google Analytics ID
                  </span>
                </label>
                <input
                  {...register("googleAnalyticsId")}
                  className="input input-bordered rounded-xl"
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-warning/20 bg-warning/5 p-4 cursor-pointer transition-colors hover:bg-warning/10">
              <div className="flex items-center gap-3">
                <ShieldAlert className="text-warning" size={22} />
                <div>
                  <p className="font-medium">Maintenance Mode</p>
                  <p className="text-sm text-base-content/60">
                    Temporarily disable public access
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                {...register("maintenanceMode")}
                className="toggle toggle-warning"
              />
            </label>
          </div>
        </div>

        {/* THEME CUSTOMIZATION */}
        <div className="card admin-surface rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
              <Palette size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Appearance</h3>
              <p className="text-sm text-base-content/60">
                Portfolio appearance
              </p>
            </div>
          </div>

          <p className="text-sm text-base-content/60 mb-6">One consistent dark appearance, using black and lemon across your portfolio and workspace.</p>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Portfolio Font</span>
            </label>
            <select
              {...register("fontFamily")}
              className="select select-bordered rounded-xl"
            >
              {fontOptions.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>

            {/* Font Preview */}
            <div
              className="mt-3 px-4 py-3 rounded-xl bg-base-200/60 border border-base-300"
              style={{
                fontFamily: fontStacks[watch("fontFamily")] || fontStacks.inter,
              }}
            >
              <p className="text-xs text-base-content/40 mb-1 font-sans">
                Preview
              </p>
              <p className="text-base font-semibold text-base-content">
                The quick brown fox jumps over the lazy dog
              </p>
              <p className="text-sm text-base-content/60 mt-0.5">
                Aa Bb Cc — 0123456789
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="card admin-surface rounded-2xl p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                <Link2 size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Navigation Links</h3>
                <p className="text-sm text-base-content/60">
                  Customize navbar menu items
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={addNavLink}
              className="btn btn-primary btn-sm gap-2 rounded-xl"
            >
              <Plus size={16} />
              Add Link
            </button>
          </div>

          {navLinks.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-base-300 rounded-2xl">
              <Menu size={40} className="mx-auto text-base-content/30 mb-3" />
              <p className="text-base-content/50">No navigation links added</p>
              <button
                type="button"
                onClick={addNavLink}
                className="btn btn-ghost btn-sm mt-3 gap-1"
              >
                <Plus size={14} />
                Add your first link
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {navLinks.map((link, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row gap-3 p-4 rounded-2xl bg-base-200/50 public-card"
                >
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-base-content/60 mb-1">
                      Label
                    </label>
                    <input
                      value={link.label}
                      onChange={(e) =>
                        updateNavLink(i, "label", e.target.value)
                      }
                      className="input input-bordered w-full rounded-xl"
                      placeholder="e.g., Home"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-base-content/60 mb-1">
                      Path
                    </label>
                    <input
                      value={link.href}
                      onChange={(e) => updateNavLink(i, "href", e.target.value)}
                      className="input input-bordered w-full rounded-xl"
                      placeholder="/projects"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => removeNavLink(i)}
                      className="btn btn-error btn-outline rounded-xl gap-1"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SEO META SETTINGS */}
        <div className="card admin-surface rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-success/10 flex items-center justify-center text-success">
              <Search size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">SEO Meta Settings</h3>
              <p className="text-sm text-base-content/60">
                Improve search engine visibility
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Meta Title</span>
              </label>
              <input
                {...register("seoMeta.title")}
                className="input input-bordered rounded-xl"
                placeholder="Portfolio | Web Developer"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Meta Description</span>
              </label>
              <textarea
                {...register("seoMeta.description")}
                rows={3}
                className="textarea textarea-bordered rounded-xl"
                placeholder="Describe your website for search engines..."
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Keywords</span>
              </label>
              <input
                {...register("seoMeta.keywords")}
                className="input input-bordered rounded-xl"
                placeholder="developer, portfolio, react, fullstack"
              />
              <p className="text-xs text-base-content/50 mt-1">
                Separate keywords with commas
              </p>
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary w-full h-14 text-base font-semibold gap-3 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          {saving ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <Save size={20} />
          )}
          {saving ? "Saving Settings..." : "Save All Settings"}
        </button>
      </form>
    </div>
  );
};

export default ManageSettings;
