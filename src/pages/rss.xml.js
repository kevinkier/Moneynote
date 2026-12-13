import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { sortByDate } from '../lib/posts';

export async function GET(context) {
  const posts = sortByDate(await getCollection('posts'));
  return rss({
    title: `${SITE.name} (${SITE.nameEn})`,
    description: SITE.description,
    site: context.site,
    trailingSlash: false,
    customData: '<language>ko-KR</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/posts/${post.id}`,
      categories: [post.data.category, ...post.data.tags.slice(0, 5)],
    })),
  });
}
