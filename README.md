# nicobako-obsidian-plugins

A collection of personal Obsidian tools, shipped as a single plugin called **Nicobako**.
Every command shows up in the command palette as `Nicobako: ...`.

## Commands

| Command | What it does |
| --- | --- |
| `Nicobako: Open today's note` | Opens today's daily note (uses the core Daily notes plugin settings if enabled, otherwise opens/creates `YYYY-MM-DD.md` at the vault root). |

## Install with BRAT

1. In Obsidian, install the **BRAT** community plugin.
2. BRAT → *Add Beta plugin* → enter `nicobako/nicobako-obsidian-plugins`.
3. Enable **Nicobako** under Community plugins.

## Development

```sh
npm install
npm run dev     # watch mode, rebuilds main.js on change
npm run build   # type-check + production build
```

To test locally, symlink or copy `main.js`, `manifest.json` and `styles.css` into
`<vault>/.obsidian/plugins/nicobako/`.

### Adding a new tool

1. Create `src/features/<tool>.ts` exporting a `register...(plugin)` function.
2. Call it from `onload()` in `src/main.ts`.

## Releasing

BRAT installs from GitHub releases. Releases are created automatically by
`.github/workflows/release.yml` on every push to `main` whenever the version in
`manifest.json` doesn't have a release yet.

To ship a new version:

```sh
npm version patch   # or minor / major — updates package.json, manifest.json, versions.json
git push            # once on main, the workflow builds and publishes the release
```

Then use BRAT's *Check for updates* in Obsidian.
