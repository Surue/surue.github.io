import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

export default defineConfig({
    site: 'https://surue.github.io',
    output: 'static',
    trailingSlash: 'always',
    // Astro 7 defaults to 'jsx', which drops whitespace between inline elements.
    compressHTML: true,
    integrations: [
        mdx(),
        react(),
    ],
});