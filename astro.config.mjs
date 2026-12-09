import { defineConfig, sharpImageService } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import expressiveCode from 'astro-expressive-code';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import legacyRedirects from './integrations/legacy-redirects.mjs';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeShiftHeadings from './plugins/rehype-shift-headings.mjs';

export default defineConfig({
    site: 'https://surue.github.io',
    output: 'static',
    // Outside node_modules so CI can keep optimized images between runs
    // (npm ci wipes node_modules). See .github/workflows/deploy.yml.
    cacheDir: './.cache/astro',
    trailingSlash: 'always',
    // Astro 7 defaults to 'jsx', which drops whitespace between inline elements.
    compressHTML: true,
    image: {
        // Long animated WebPs (hundreds of frames) exceed sharp's default
        // pixel limit, which counts every frame.
        service: sharpImageService({ limitInputPixels: 1_000_000_000 }),
    },
    markdown: {
        // Astro 7 defaults to the Sätteri processor; remark/rehype plugins
        // (math, Expressive Code) need the unified pipeline.
        processor: unified({
            remarkPlugins: [remarkMath],
            rehypePlugins: [rehypeShiftHeadings, rehypeKatex],
        }),
    },
    integrations: [
        // Must come before mdx() so MDX code blocks are processed too.
        expressiveCode({
            themes: ['github-dark', 'github-light'],
            // The site switches themes with <html data-theme="dark|light">.
            useDarkModeMediaQuery: false,
            themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
            styleOverrides: {
                borderRadius: '18px',
                codeFontFamily: "'JetBrains Mono Variable', 'Cascadia Code', Consolas, monospace",
                codeFontSize: '0.9rem',
                codeLineHeight: '1.65',
            },
        }),
        mdx(),
        react(),
        sitemap(),
        legacyRedirects(),
        // Indexes pages marked with data-pagefind-body (articles, projects).
        pagefind(),
    ],
});
