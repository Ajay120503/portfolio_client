import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { cwd } from "node:process";
import { expect, it } from "vitest";
const root = resolve(cwd(), "src");
const css = readFileSync(`${root}/index.css`, "utf8");
const color = (name) =>
  css.match(new RegExp(`--color-${name}:\\s*(#[a-f0-9]{6})`, "i"))[1];
const rgb = (hex) =>
  hex
    .slice(1)
    .match(/../g)
    .map((value) => parseInt(value, 16));
const mix = (foreground, background, opacity) =>
  foreground.map(
    (value, index) => value * opacity + background[index] * (1 - opacity),
  );
const luminance = (values) =>
  values
    .map((value) => {
      const channel = value / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    })
    .reduce(
      (total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index],
      0,
    );
const contrast = (first, second) => {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};
const black = [0, 0, 0];
const text = rgb(color("base-content"));
const lemon = rgb(color("primary"));
it("keeps body, muted, button, and translucent-panel text above a 4.5:1 contrast ratio", () => {
  for (const background of [
    black,
    mix(lemon, black, 0.1),
    mix(lemon, black, 0.2),
  ]) {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(mix(text, background, 0.65), background),
    ).toBeGreaterThanOrEqual(4.5);
  }
  expect(contrast(black, lemon)).toBeGreaterThanOrEqual(4.5);
});
it("does not flatten translucent backgrounds or color all hover variants through substring selectors", () => {
  expect(css).not.toContain('[class*="bg-white"]');
  expect(css).not.toContain('[class*="hover:bg-primary"]');
});
it("does not allow very faint body-text utilities back into public or admin content", () => {
  function scan(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (["tests", "reactbits"].includes(entry.name)) continue;
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) scan(path);
      else if (path.endsWith(".jsx")) {
        const source = readFileSync(path, "utf8");
        for (const match of source.matchAll(/\btext-base-content\/(\d+)\b/g))
          expect(
            Number(match[1]),
            `${path}: ${match[0]}`,
          ).toBeGreaterThanOrEqual(65);
      }
    }
  }
  scan(root);
});
it("uses stable async controls for all admin form submissions", () => {
  for (const file of readdirSync(`${root}/pages/admin`).filter((file) =>
    file.endsWith(".jsx"),
  )) {
    const source = readFileSync(`${root}/pages/admin/${file}`, "utf8");
    expect(source, file).not.toMatch(/<button\b[^>]*type="submit"/);
  }
});
