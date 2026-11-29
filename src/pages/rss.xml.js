import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';


export async function GET(context) {
	const posts = await getCollection('post');
	return rss({
		title: "Muhammad Fikri",
		description: "my blog",
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/blog/${post.id}/`,
		})),
	});
}
