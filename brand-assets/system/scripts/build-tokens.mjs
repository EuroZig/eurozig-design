#!/usr/bin/env node
// Generates the token exports in brand-assets/system/ from DESIGN.md (repository root):
//   variables.css       light on :root, dark on .dark / [data-theme="dark"] / prefers-color-scheme
//   variables.dark.css  dark only, on :root
//   tokens.json         { light, dark, data, radius, spacing, font }
//
// Sources in DESIGN.md: the "Semantic tokens" table, the "Data visualization palette"
// table and the `rounded` / `spacing` frontmatter. No dependencies.
//
// Usage (from the repository root): node brand-assets/system/scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const systemDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const md = readFileSync(join(systemDir, "../../DESIGN.md"), "utf8");

const light = {};
const dark = {};
for (const m of md.matchAll(/^\| `([a-z-]+)` \| `--color-[a-z-]+` \| `(#[0-9A-Fa-f]{6})` \| `(#[0-9A-Fa-f]{6})` \|/gm)) {
  dark[m[1]] = m[2];
  light[m[1]] = m[3];
}
const data = { light: [], dark: [] };
for (const m of md.matchAll(/^\| (\d) \| [a-z]+ \| `(#[0-9A-Fa-f]{6})` \| `(#[0-9A-Fa-f]{6})` \|$/gm)) {
  data.light[+m[1] - 1] = m[2];
  data.dark[+m[1] - 1] = m[3];
}
const block = (key) => {
  const fm = md.split(/^---$/m)[1];
  const section = fm.match(new RegExp(`^${key}:\\n((?:  .+\\n)+)`, "m"))[1];
  return Object.fromEntries([...section.matchAll(/^  ([\w-]+): (.+)$/gm)].map((m) => [m[1], m[2].trim()]));
};
const radius = block("rounded");
const spacing = block("spacing");
const font = {
  sans: 'Inter, "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif',
  serif: '"Roboto Slab", Rockwell, Georgia, ui-serif, serif',
  mono: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};
if (Object.keys(light).length < 30 || data.light.length !== 6) {
  console.error("could not read token tables from DESIGN.md");
  process.exit(1);
}

const vars = (colors, series, indent) =>
  [
    ...Object.entries(colors).map(([k, v]) => `${indent}--color-${k}: ${v};`),
    ...series.map((v, i) => `${indent}--color-data-${i + 1}: ${v};`),
  ].join("\n");
const shared = [
  ...Object.entries(radius).map(([k, v]) => `  --radius-${k}: ${v};`),
  ...Object.entries(spacing).map(([k, v]) => `  --space-${k}: ${v};`),
  `  --font-sans: ${font.sans};`,
  `  --font-serif: ${font.serif};`,
  `  --font-mono: ${font.mono};`,
  // The dotted rule (see DESIGN.md > Rules). Use as `background: var(--pattern-dot) 0 50% / 6px 6px repeat-x`.
  `  --pattern-dot: radial-gradient(circle, var(--color-rule) 0.8px, color-mix(in srgb, var(--color-rule) 80%, transparent) 1.1px, transparent 1.6px);`,
].join("\n");
const header = "/* Generated from DESIGN.md by brand-assets/system/scripts/build-tokens.mjs. Do not edit. */\n";

writeFileSync(
  join(systemDir, "variables.css"),
  `${header}:root {
  color-scheme: light;
${shared}
${vars(light, data.light, "  ")}
}

.dark,
[data-theme="dark"] {
  color-scheme: dark;
${vars(dark, data.dark, "  ")}
}

@media (prefers-color-scheme: dark) {
  :root:where(:not([data-theme="light"]):not(.light)) {
    color-scheme: dark;
${vars(dark, data.dark, "    ")}
  }
}
`,
);
writeFileSync(
  join(systemDir, "variables.dark.css"),
  `${header}:root {
  color-scheme: dark;
${shared}
${vars(dark, data.dark, "  ")}
}
`,
);
writeFileSync(
  join(systemDir, "tokens.json"),
  JSON.stringify({ $source: "DESIGN.md", light, dark, data, radius, spacing, font }, null, 2) + "\n",
);
console.log(`wrote variables.css, variables.dark.css, tokens.json (${Object.keys(light).length} color tokens, ${data.light.length} data slots)`);
