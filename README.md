# surue.github.io

Personal site of Nicolas Schneider: technical game development articles, courses
(procedural generation, Git, gameplay programming…), and project portfolio.

Live site: <https://surue.github.io>

## Stack

- [Astro](https://astro.build) static site, content written in Markdown / MDX
- React islands for interactive demos (e.g. `GraphDemo`)
- GitHub Actions build and deployment to GitHub Pages

## Development

Prerequisites: Node.js 22.12 or newer.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run check     # type-check Astro, TS and content
```

The first build optimizes every image and takes about a minute; later builds reuse
`.cache/astro` and take a few seconds (CI caches it too).

VS Code tasks for `dev` and `build` are available in `.vscode/tasks.json`.

## Project structure

| Path | Content |
|---|---|
| `src/content/posts/` | Articles and course episodes (`.md` / `.mdx`) |
| `src/content/series/` | Courses: one file per series (status, level, objectives) |
| `src/content/projects/` | Project pages |
| `src/content/languages/` | Programming language hub pages |
| `src/content.config.ts` | Content collection schemas (frontmatter) |
| `src/components/` | Astro and React components, including MDX components |
| `src/data/` | Site metadata, navigation, tags, graph presets |
| `src/layouts/` | Base, article and project layouts |
| `src/pages/` | Routes |
| `src/styles/` | Design tokens and global styles |
| `src/assets/images/` | Images (optimized at build time: WebP, responsive sizes) |
| `public/` | Files served as-is (favicon, PDF) |
| `plugins/` | Markdown plugins (content headings are demoted one level) |
| `docs/editorial/` | Writing guides, including the [MDX components](docs/editorial/components.md) |

## Writing an article

1. Create `src/content/posts/<slug>.md` (or `.mdx` to use components).
2. Fill the frontmatter defined in `src/content.config.ts` (`title`, `date`, `tags`,
   `type`, optional `level`). Keep `draft: true` until ready.
   For a course episode, also set `series` (id of a file in `src/content/series/`),
   `series_order`, `objectives` and `prerequisites`. Draft episodes appear as
   "coming soon" on the course page, without a link.
   Start sections with `#`: the layout renders the title as the page's `<h1>`.
3. Put images in `src/assets/images/posts/<slug>/` and reference them with a relative
   path, e.g. `thumbnail: ../../assets/images/posts/<slug>/cover.png` and
   `![Alt text](../../assets/images/posts/<slug>/figure.png)`. In MDX components,
   import the image (`import figure from "@/assets/images/..."`) and pass it as `src`.
   Prefer animated WebP over GIF for animations.
4. Run `npm run check` and `npm run build` before publishing.

## Deployment

Every push to `master` triggers `.github/workflows/deploy.yml`, which builds the site
and deploys `dist/` to GitHub Pages (Settings → Pages → Source: GitHub Actions).
The workflow can also be started manually from the Actions tab.
