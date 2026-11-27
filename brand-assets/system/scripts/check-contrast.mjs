#!/usr/bin/env node
// Checks WCAG contrast for the semantic token pairs of DESIGN.md (repository root).
//
// Reads the "Semantic tokens" table (| `token` | `--color-x` | `#dark` | `#light` | use |),
// computes every pair in PAIRS for dark and light, and prints a Markdown table.
// With --write, replaces the block between <!-- contrast:start --> and
// <!-- contrast:end --> in DESIGN.md. Exits 1 if any pair fails.
//
// Usage (from the repository root): node brand-assets/system/scripts/check-contrast.mjs [--write]
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const designPath = join(dirname(fileURLToPath(import.meta.url)), "../../../DESIGN.md");

// [foreground token, background token, minimum ratio]
const PAIRS = [
  ["foreground", "background", 4.5],
  ["card-foreground", "card", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["destructive-foreground", "destructive", 4.5],
  ["destructive-text", "background", 4.5],
  ["destructive-text", "card", 4.5],
  ["success-foreground", "success", 4.5],
  ["warning-foreground", "warning", 4.5],
  ["info-foreground", "info", 4.5],
  ["popover-foreground", "popover", 4.5],
  ["foreground", "band", 4.5],
  ["muted-foreground", "band", 4.5],
  ["foreground", "gutter", 4.5],
  ["link", "background", 4.5],
  ["link", "card", 4.5],
  ["link", "band", 4.5],
  ["brand-blue", "brand-orange", 3],
  ["input", "background", 3],
  ["input", "card", 3],
  ["ring", "background", 3],
  ["ring", "card", 3],
  ["primary", "background", 3],
];

const md = readFileSync(designPath, "utf8");
const tokens = {};
const row = /^\| `([a-z-]+)` \| `--color-[a-z-]+` \| `(#[0-9A-Fa-f]{6})` \| `(#[0-9A-Fa-f]{6})` \|/gm;
for (const m of md.matchAll(row)) tokens[m[1]] = { dark: m[2], light: m[3] };

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = false;
const lines = ["| Pair | Dark | Light | Minimum | Result |", "| --- | --- | --- | --- | --- |"];
for (const [fg, bg, min] of PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`missing token in table: ${tokens[fg] ? bg : fg}`);
    process.exit(2);
  }
  const d = ratio(tokens[fg].dark, tokens[bg].dark);
  const l = ratio(tokens[fg].light, tokens[bg].light);
  const ok = d >= min && l >= min;
  if (!ok) failed = true;
  lines.push(`| \`${fg}\` on \`${bg}\` | ${d.toFixed(2)} | ${l.toFixed(2)} | ${min} | ${ok ? "pass" : "**FAIL**"} |`);
}
const table = lines.join("\n");
console.log(`${Object.keys(tokens).length} tokens read from DESIGN.md\n\n${table}`);

if (process.argv.includes("--write")) {
  const next = md.replace(
    /<!-- contrast:start -->[\s\S]*?<!-- contrast:end -->/,
    `<!-- contrast:start -->\n${table}\n<!-- contrast:end -->`,
  );
  writeFileSync(designPath, next);
  console.log("\nDESIGN.md updated.");
}
process.exit(failed ? 1 : 0);
