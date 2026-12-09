import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().optional(),
        excerpt: z.string().optional(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        languages: z.array(z.string()).default([]),
        // Path relative to the entry, e.g. ../../assets/images/posts/<slug>/cover.png
        thumbnail: image().optional(),
        draft: z.boolean().default(false),
        // Editorial metadata
        type: z.enum(['article', 'course', 'note', 'devlog']).default('article'),
        // Id of an entry in src/content/series/
        series: reference('series').optional(),
        series_order: z.number().int().optional(),
        level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
        // Course metadata, shown at the top of the article
        objectives: z.array(z.string()).default([]),
        prerequisites: z.array(z.string()).default([]),
        estimated_time: z.string().optional(),
        featured: z.boolean().default(false),
    }),
});

const series = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/series' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        level: z.enum(['beginner', 'intermediate', 'advanced']),
        status: z.enum(['planned', 'in-progress', 'complete']),
        // Sort key on /courses/ and the home page
        order: z.number().int(),
        objectives: z.array(z.string()).default([]),
        prerequisites: z.array(z.string()).default([]),
        tags: z.array(z.string()).default([]),
        thumbnail: image().optional(),
        draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().optional(),
        excerpt: z.string().optional(),
        role: z.string().optional(),
        type: z.enum(['pro', 'school', 'jam', 'perso']).optional(),
        last_update: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        languages: z.array(z.string()).default([]),
        // Path relative to the entry, e.g. ../../assets/images/posts/<slug>/cover.png
        thumbnail: image().optional(),
        github: z.string().optional(),
        github_repo: z.string().optional(),
        gitlab: z.string().optional(),
        steam: z.string().optional(),
        company: z.string().optional(),
        jam_name: z.string().optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
    }),
});

const languages = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/languages' }),
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        draft: z.boolean().default(false),
    }),
});

export const collections = {
    posts,
    projects,
    languages,
    series,
};