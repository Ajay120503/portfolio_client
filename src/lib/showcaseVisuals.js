export function serviceVisual(title, index = 0) {
  const initials =
    title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .replace(/[^a-z0-9]/gi, "")
      .toUpperCase() || "S";
  const art =
    index % 3 === 0
      ? '<rect x="150" y="140" width="600" height="420" rx="25"/><path d="M150 230h600M340 230v330"/><circle cx="190" cy="185" r="10" fill="#e4ff43"/><rect x="385" y="275" width="310" height="160" rx="12"/><path d="M385 480h310M385 510h200M190 280h105M190 320h105M190 360h70"/>'
      : index % 3 === 1
        ? '<rect x="220" y="100" width="460" height="500" rx="8"/><circle cx="450" cy="350" r="165"/><path d="m450 140 45 140 155 70-155 45-45 165-55-165-150-45 150-70Z"/>'
        : '<rect x="120" y="170" width="660" height="360" rx="25"/><circle cx="450" cy="350" r="100"/><path d="m425 295 85 55-85 55Z" fill="#e4ff43"/><path d="M165 575h570M240 145v-35M660 145v-35M165 620v-20M230 620v-40M295 620v-25M360 620v-55M425 620v-35M490 620v-50M555 620v-20M620 620v-45M685 620v-30"/>';
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700"><rect width="900" height="700" fill="#000"/><g stroke="#e4ff43" stroke-width="2" fill="none">${art}</g><text x="45" y="60" fill="#e4ff43" font-family="Arial,sans-serif" font-size="20" letter-spacing="6">SERVICE / ${String(index + 1).padStart(2, "0")}</text><text x="850" y="665" fill="#e4ff43" font-family="Arial,sans-serif" font-size="28" text-anchor="end">${initials} ↗</text></svg>`)}`;
}
