// Generates static redirect pages for URLs of the former Jekyll site,
// so old links and search results keep working on GitHub Pages.
//
// Astro's `redirects` option cannot emit file-style sources such as
// `/about_me.html` while `trailingSlash` is 'always', so the pages are
// written after the build instead.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Old URL (as served by Jekyll) -> current URL. */
export const legacyRedirects = {
    '/about_me.html': '/about/',
    '/blog.html': '/blog/',
    '/projects.html': '/projects/',

    '/2020/04/07/particle-systems/': '/blog/particle-systems/',
    '/2020/04/08/post-mortem-how-to-survive-a-6-months-school-project/':
        '/blog/post-mortem-how-to-survive-a-6-months-school-project/',
    '/2020/04/13/how-to-make-more-in-the-same-time/': '/blog/how-to-make-more-in-the-same-time/',
    '/2020/04/18/ai-in-an-ecs-environment/': '/blog/',
    '/2020/04/29/one-week-later/': '/blog/one-week-later/',

    '/language/cpp.html': '/languages/cpp/',
    '/language/csharp.html': '/languages/csharp/',

    '/projects/ai_group_movement.html': '/projects/group-movement-and-avoidance/',
    '/projects/answer_knot.html': '/projects/answer-knot/',
    '/projects/cryptical_path.html': '/projects/cryptical-path/',
    '/projects/dont_forget.html': '/projects/dont-forget/',
    '/projects/helll_eluja.html': '/projects/hell-eluja/',
    '/projects/nastrond.html': '/projects/nastrond/',
    '/projects/pok_engine.html': '/projects/pok-project/',
    '/projects/raid_heroes.html': '/projects/raid-heroes/',
    '/projects/space_dwarf.html': '/projects/space-dwarf/',
    '/projects/space_infestation.html': '/projects/space-infestation/',
    '/projects/spongebob_patty_pursuit.html': '/projects/spongebob-patty-pursuit/',
    '/projects/team_kwa_kwa.html': '/projects/team-kwa-kwa/',
    '/projects/tiny_world.html': '/projects/tiny-worlds-idle-dragon-game/',
    '/projects/valiant_hearts.html': '/projects/valiant-hearts-coming-home/',
    '/projects/wish_you_were_beer.html': '/projects/wish-you-were-beer/',

    '/tag/AI.html': '/tags/ai/',
    '/tag/game-engine.html': '/tags/game-engine/',
    '/tag/optimization.html': '/tags/optimization/',
    '/tag/pcg.html': '/tags/pcg/',
    '/tag/post-mortem.html': '/tags/post-mortem/',
    '/tag/tools.html': '/tags/tools/',
    '/tag/unity.html': '/tags/unity/',
};

const page = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<meta http-equiv="refresh" content="0; url=${target}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}">
</head>
<body>
<p>This page has moved to <a href="${target}">${target}</a>.</p>
<script>location.replace(${JSON.stringify(target)});</script>
</body>
</html>
`;

/** @returns {import('astro').AstroIntegration} */
export default function legacyRedirectsIntegration() {
    return {
        name: 'legacy-redirects',
        hooks: {
            'astro:build:done': async ({ dir, logger }) => {
                const root = fileURLToPath(dir);
                for (const [from, to] of Object.entries(legacyRedirects)) {
                    const file = from.endsWith('/') ? join(root, from, 'index.html') : join(root, from);
                    await mkdir(dirname(file), { recursive: true });
                    await writeFile(file, page(to));
                }
                logger.info(`${Object.keys(legacyRedirects).length} legacy redirect pages written`);
            },
        },
    };
}
