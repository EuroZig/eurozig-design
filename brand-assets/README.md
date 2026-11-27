# EuroZig brand assets

The design system lives in [`../DESIGN.md`](../DESIGN.md). This folder holds only the assets it references.

- `logos/`: the mark, the website logo block, the wordmark and the horizontal lockups (one SVG per allowed color), `favicon/`, and the unmodified Zig logomark the mark is built from (`source-zig-mark.svg`)
- `fonts/`: Inter, Roboto Slab and Roboto Mono (variable woff2; latin, latin-ext, greek, cyrillic) with `fonts.css`, `manifest.json` and the license files
- `imagery/`: the mascot illustrations, the legacy "Join us" banner and a reference event photo
- `brand.json`: a machine-readable brand summary for tools and agents
- `system/`: generated token exports and the scripts (run from the repository root):
  - `node brand-assets/system/scripts/build-tokens.mjs` writes `variables.css`, `variables.dark.css` and `tokens.json` from `../DESIGN.md`. Do not edit these files by hand.
  - `node brand-assets/system/scripts/check-contrast.mjs [--write]` checks the contrast of the token pairs and updates the table in `../DESIGN.md`.
  - `node brand-assets/system/scripts/apply-design-tokens.mjs <target.css>` copies `variables.css` into another project.

## Licenses

| Asset | License |
| --- | --- |
| `logos/eurozig-mark*`, `logos/eurozig-lockup-*`, `logos/favicon/*`, `logos/source-zig-mark.svg` | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Contains the Zig logo © the Zig project ([ziglang/logo](https://github.com/ziglang/logo)) |
| `logos/eurozig-block.svg`, `logos/eurozig-wordmark-*` | © EuroZig e.V. |
| `fonts/inter/`, `fonts/roboto-mono/` | SIL Open Font License 1.1 (`OFL.txt` in each folder) |
| `fonts/roboto-slab/` | Apache License 2.0 (`LICENSE.txt`) |
| `imagery/` | © EuroZig e.V. All rights reserved until the mascot license is settled (see DESIGN.md > Open questions) |
