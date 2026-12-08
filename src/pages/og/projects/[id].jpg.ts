import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderSocialImage } from '@/utils/social-image';

// Link preview image of each project: /og/projects/<id>.jpg
export const getStaticPaths = (async () => {
    const projects = await getCollection('projects', (entry) => !entry.data.draft && !!entry.data.thumbnail);
    return projects.map((entry) => ({ params: { id: entry.id }, props: { filePath: entry.filePath ?? '' } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => renderSocialImage(props.filePath);
