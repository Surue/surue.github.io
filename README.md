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

VS Code tasks for `dev` and `build` are available in `.vscode/tasks.json`.

## Project structure

| Path | Content |
|---|---|
| `src/content/posts/` | Articles and course episodes (`.md` / `.mdx`) |
| `src/content/projects/` | Project pages |
| `src/content/languages/` | Programming language hub pages |
| `src/content/config.ts` | Content collection schemas (frontmatter) |
| `src/components/` | Astro and React components, including MDX components |
| `src/data/` | Site metadata, navigation, tags, graph presets |
| `src/layouts/` | Base, article and project layouts |
| `src/pages/` | Routes |
| `src/styles/` | Design tokens and global styles |
| `public/assets/` | Static images and files, served as-is |

## Writing an article

1. Create `src/content/posts/<slug>.md` (or `.mdx` to use components).
2. Fill the frontmatter defined in `src/content/config.ts` (`title`, `date`, `tags`,
   `type`, optional `series` / `series_order` / `level`). Keep `draft: true` until ready.
3. Put images in `public/assets/images/posts/<slug>/`.
4. Run `npm run check` and `npm run build` before publishing.

## Deployment

Every push to `master` triggers `.github/workflows/deploy.yml`, which builds the site
and deploys `dist/` to GitHub Pages (Settings → Pages → Source: GitHub Actions).
The workflow can also be started manually from the Actions tab.
