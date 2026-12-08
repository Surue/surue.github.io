import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderSocialImage } from '@/utils/social-image';

// Link preview image of each article: /og/blog/<id>.jpg
export const getStaticPaths = (async () => {
    const posts = await getCollection('posts', (entry) => !entry.data.draft && !!entry.data.thumbnail);
    return posts.map((entry) => ({ params: { id: entry.id }, props: { filePath: entry.filePath ?? '' } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => renderSocialImage(props.filePath);
