import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '@/data/site';

export async function GET(context: APIContext) {
    const posts = (await getCollection('posts'))
        .filter((entry) => !entry.data.draft)
        .sort((left, right) => right.data.date.getTime() - left.data.date.getTime());

    return rss({
        title: `${site.title} — Articles`,
        description: site.tagline,
        site: context.site ?? 'https://surue.github.io',
        trailingSlash: true,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description ?? post.data.excerpt,
            pubDate: post.data.date,
            link: `/blog/${post.id}/`,
            categories: post.data.tags,
        })),
        customData: '<language>en</language>',
    });
}
