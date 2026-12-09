import { getCollection, type CollectionEntry } from 'astro:content';

export type SeriesEntry = CollectionEntry<'series'>;
export type PostEntry = CollectionEntry<'posts'>;

export type SeriesWithEpisodes = {
    series: SeriesEntry;
    /** Published episodes, in series order. */
    episodes: PostEntry[];
    /** Draft episodes, in series order: listed as "coming soon", never linked. */
    upcoming: PostEntry[];
    /** Published / (published + upcoming), 0 when nothing is planned yet. */
    progress: number;
};

export const statusLabels: Record<SeriesEntry['data']['status'], string> = {
    planned: 'Planned',
    'in-progress': 'In progress',
    complete: 'Complete',
};

export const levelLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
} as const;

export const typeLabels: Record<PostEntry['data']['type'], string> = {
    article: 'Article',
    course: 'Course',
    note: 'Note',
    devlog: 'Devlog',
};

const byOrder = (a: PostEntry, b: PostEntry) =>
    (a.data.series_order ?? 0) - (b.data.series_order ?? 0);

/** Every non-draft series with its episodes, sorted by `order`. */
export async function getAllSeries(): Promise<SeriesWithEpisodes[]> {
    const [series, posts] = await Promise.all([
        getCollection('series', (entry) => !entry.data.draft),
        getCollection('posts'),
    ]);

    return series
        .sort((a, b) => a.data.order - b.data.order)
        .map((entry) => {
            const inSeries = posts.filter((post) => post.data.series?.id === entry.id).sort(byOrder);
            const episodes = inSeries.filter((post) => !post.data.draft);
            const upcoming = inSeries.filter((post) => post.data.draft);
            const total = episodes.length + upcoming.length;
            return {
                series: entry,
                episodes,
                upcoming,
                progress: total === 0 ? 0 : episodes.length / total,
            };
        });
}

/** The series a post belongs to, with its neighbours. */
export async function getSeriesContext(post: PostEntry) {
    const id = post.data.series?.id;
    if (!id) return undefined;
    const found = (await getAllSeries()).find((item) => item.series.id === id);
    if (!found) return undefined;
    const index = found.episodes.findIndex((episode) => episode.id === post.id);
    return {
        ...found,
        index,
        previous: index > 0 ? found.episodes[index - 1] : undefined,
        next: index >= 0 ? found.episodes[index + 1] : undefined,
        nextUpcoming: index === found.episodes.length - 1 ? found.upcoming[0] : undefined,
    };
}

export const episodeCountLabel = ({ series, episodes }: SeriesWithEpisodes) => {
    if (episodes.length === 0) return 'Coming soon';
    if (series.data.status === 'complete') {
        return `${episodes.length} episode${episodes.length > 1 ? 's' : ''}`;
    }
    return `${episodes.length} episode${episodes.length > 1 ? 's' : ''} published`;
};

export const formatDate = (date: Date) =>
    date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
