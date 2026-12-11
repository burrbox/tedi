import { env } from "@/env";
import { db } from "@/server/db";
import type { MetadataRoute } from "next";

export const revalidate = 300;

const pages = ["/", "/about", "/petitions", "/blog", "/campaigns", "/join-us", "/toolkit", "/crafts"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const posts = await db.post.findMany({ select: { slug: true, updatedAt: true } });

	return [
		...pages.map((path) => ({ url: new URL(path, env.URL).href })),
		...posts.map(({ slug, updatedAt }) => ({
			url: new URL(`/blog/${encodeURIComponent(slug)}`, env.URL).href,
			lastModified: updatedAt,
		})),
	];
}
