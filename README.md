# eurozig-design

The EuroZig design system for every EuroZig surface: [eurozig.eu](https://eurozig.eu), event pages, the newsletter, slides, social cards, print and member tools.

| Path | Content |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | The design system. Prescriptive, single source of truth for tokens, type, components and patterns. |
| [`brand-assets/`](brand-assets/) | The assets it references: logos and favicons, fonts, mascot imagery, generated token exports and their scripts |

## Using it in a project

Add this repository as a git submodule at `design/`:

```bash
git submodule add https://github.com/EuroZig/eurozig-design design   # HTTPS, so CI can clone it without SSH keys
git config submodule.recurse true                                    # keep design/ in sync on pull and checkout
```

Then reference the files from there:

```html
<link rel="stylesheet" href="/design/brand-assets/fonts/fonts.css">
<link rel="stylesheet" href="/design/brand-assets/system/variables.css">
<link rel="icon" href="/design/brand-assets/logos/favicon/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/design/brand-assets/logos/favicon/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/design/brand-assets/logos/favicon/favicon-180.png">
```

Pin a commit and bump it deliberately (`git -C design pull && git add design`).

### Setup prompt

To migrate a project that still has a local copy in `design/`, paste this prompt into a coding agent running in that project:

````text
Add the EuroZig design system as a git submodule and wire it into mise. If the project has a local copy of the design system in a `design/` folder, remove it and replace it with the submodule under the same name.

1. Remove the local copy (if there is one), then add the submodule at the same path:

   ```bash
   git rm -r design
   rm -rf design
   git submodule add https://github.com/EuroZig/eurozig-design design
   ```

   Use HTTPS, not SSH, so CI can clone it without SSH keys.

2. In mise.toml, add:

   ```toml
   [hooks]
   postinstall = """
   git config submodule.recurse true
   git submodule update --init --recursive
   """

   [tasks.submodules]
   description = "Sync git submodules"
   run = "git submodule update --init --recursive"

   [tasks."submodules:bump"]
   description = "Move git submodules to their remote's latest commit (commit the result)"
   # `submodules` checks out the commits this repo records; this moves those
   # records forward. Left uncommitted, so the bump lands as a reviewed change.
   run = """
   git submodule sync --recursive
   git submodule update --init --recursive --remote
   git submodule status
   """
   ```

   If mise.toml already has a [hooks] or [tasks] section, merge into it instead of duplicating.

3. Run `mise install`, then check that `git config submodule.recurse` prints `true` and that `design/` is populated.

4. In the README's dev commands, add:
   - `mise install`: installs tools and initializes submodules
   - `mise run submodules`: manually re-syncs submodules
   - `mise run submodules:bump`: moves submodules to their remote's latest commit; commit the result

5. If the project has GitHub Actions (or Forgejo) CI, check out with:

   ```yaml
   - uses: actions/checkout@v4
     with:
       submodules: recursive
   ```

   The design repository is public, so the default job token is enough.
````

## Changing tokens

Edit the tables in `DESIGN.md`, then run from the repository root (Node 18 or newer, no dependencies):

```bash
node brand-assets/system/scripts/build-tokens.mjs           # regenerate variables.css, variables.dark.css, tokens.json
node brand-assets/system/scripts/check-contrast.mjs --write # recheck WCAG contrast and update the table in DESIGN.md
```

## Licenses

The code and documentation in this repository are MIT licensed (see [`LICENSE`](LICENSE)). The logos, fonts and imagery carry their own licenses, listed in [`brand-assets/README.md`](brand-assets/README.md#licenses). The EuroZig mark contains the Zig logo and is shared under CC BY-SA 4.0.
