// Local SVG previews keep missing media useful without fetching stock imagery.
export function mediaPreview(title = "Creative work", kind = "PROJECT") {
  const initials =
    title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .replace(/[^a-z0-9]/gi, "")
      .toUpperCase() || "↗";
  const safeKind = kind.replace(/[^a-z -]/gi, "").toUpperCase();
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#000"/><rect x="26" y="26" width="748" height="548" rx="16" fill="none" stroke="#343810"/><circle cx="400" cy="275" r="170" fill="none" stroke="#343810"/><path d="M80 275h640M400 90v370" stroke="#343810"/><text x="400" y="325" font-family="Arial,sans-serif" font-size="140" font-weight="700" text-anchor="middle" fill="#e4ff43">${initials}</text><text x="60" y="530" font-family="Arial,sans-serif" font-size="18" letter-spacing="6" fill="#e4ff43">${safeKind}</text><path d="M685 490h35v35m0-35-45 45" fill="none" stroke="#e4ff43" stroke-width="4"/></svg>`)}`;
}
