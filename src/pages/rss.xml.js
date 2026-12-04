import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
    const projects = await getCollection('projects');
    const notes = await getCollection('notes');

    const items = [
        ...projects.map((item) => ({
            title: `[Project] ${item.data.title}`,
            description: item.data.description,
            pubDate: new Date(item.data.date),
            link: `/projects/${item.id}`,
        })),
        ...notes.map((item) => ({
            title: `[Note] ${item.data.title}`,
            description: item.data.description,
            pubDate: new Date(item.data.date),
            link: `/notes/${item.id}`,
        })),
    ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

    return rss({
        title: 'hughslye',
        description: 'Personal website of Hugh Slye Chen.',
        site: context.site,
        items,
    });
}