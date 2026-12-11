import Link from "next/link";
import Image from "next/image";
import { getBlogPage } from "@/lib/serverActions";
import { type Metadata } from "next";
import { env } from "@/env";
import { type WebPage, type WithContext } from "schema-dts";
import { JsonLd } from "@/components/jsonLd";
import { PenLine, ArrowRight } from "lucide-react";
import BlogFeed from "./blogFeed";
import { BlogEditorLink } from "./blogEditorLink";

export const revalidate = 300;

export const metadata: Metadata = {
	title: { default: "Blog", template: "%s - Blog" },
	description: "Read the latest articles from the Environmental Defense Initiative.",
	keywords: ["blog", "articles", "news", "environment", "climate", "sustainability"],
	alternates: { canonical: `${env.URL}/blog` },
	openGraph: {
		type: "website",
		siteName: "The Environmental Defense Initiative",
		title: "Blog - TEDI",
		description: "Read the latest articles from the Environmental Defense Initiative.",
		url: `${env.URL}/blog`,
	},
};

const jsonLd: WithContext<WebPage> = {
	"@context": "https://schema.org",
	"@type": "WebPage",
	name: "The Environmental Defense Initiative Blog",
	description: "Read the latest articles from the Environmental Defense Initiative.",
	url: `${env.URL}/blog`,
};

export default async function Blog() {
	const { posts: latestPosts, nextCursor } = await getBlogPage();

	const [featuredPost] = latestPosts;
	const posts = featuredPost?.image ? latestPosts.slice(1) : latestPosts;
	const ArticlesHeading = featuredPost?.image ? "h2" : "h1";

	return (
		<>
			<JsonLd data={jsonLd} />

			{/* Submit article banner */}
			<section className="w-full bg-gradient-to-b from-stone-100 to-white pt-24 dark:from-stone-800 dark:to-stone-950">
				<div className="container mx-auto max-w-6xl px-4 sm:px-6">
					<BlogEditorLink
						className="mb-4 inline-flex h-9 items-center justify-center rounded-md bg-green-600 px-4 text-sm font-medium text-white hover:bg-green-700"
						href="/blog/admin/edit/new"
					>
						New article
					</BlogEditorLink>
					<div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row dark:border-stone-700/50 dark:bg-stone-800/60">
						<div className="flex items-start gap-3">
							<div className="rounded-full bg-green-100 p-2 dark:bg-green-900/30">
								<PenLine className="h-5 w-5 text-green-600 dark:text-green-400" />
							</div>
							<div>
								<h3 className="font-semibold text-stone-800 dark:text-stone-100">Want to take action?</h3>
								<p className="text-sm text-stone-500 dark:text-stone-400">
									We&apos;ve opened our blog submissions to anyone interested. Try your hand at writing an article!
								</p>
							</div>
						</div>
						<Link
							href="https://docs.google.com/forms/d/e/1FAIpQLScPyNKW82l-B3YJypShgVB6m6WKZ4dqpyFsuzFvKhVdQPbmaA/viewform"
							className="inline-flex shrink-0 items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
						>
							Submit an Article
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>
				</div>
			</section>

			{/* Featured post */}
			<section className="w-full bg-gradient-to-b from-white to-stone-50 py-8 dark:from-stone-950 dark:to-stone-900">
				<div className="container mx-auto max-w-6xl px-4 sm:px-6">
					{featuredPost?.image && (
						<div className="relative isolate grid min-h-[clamp(360px,50svh,560px)] overflow-hidden rounded-2xl bg-stone-800 shadow-xl">
							<Image
								className="-z-10 object-cover"
								src={featuredPost.image}
								fill
								sizes="(min-width: 1152px) 1104px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
								priority
								alt=""
							/>
							<div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
							<div className="min-w-0 self-end break-words px-5 pb-6 pt-16 md:p-8 lg:p-10">
								<div className="max-w-2xl space-y-3">
									<span className="inline-block rounded-full bg-green-600 px-3 py-1 text-sm font-medium text-white">
										Featured
									</span>
									<h1 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
										{featuredPost.title}
									</h1>
									<div className="flex items-center gap-3">
										<Image
											className="shrink-0 rounded-full"
											src={featuredPost.authorAvatar}
											unoptimized
											width={32}
											height={32}
											alt=""
										/>
										<span className="text-sm text-stone-200">
											<span className="font-medium">{featuredPost.authorName}</span>
											<span className="mx-2 opacity-60">·</span>
											<time dateTime={featuredPost.publishedAt}>{featuredPost.publishedDate}</time>
										</span>
									</div>
									<p className="line-clamp-2 text-sm text-stone-300 md:text-base">{featuredPost.summary}</p>
									<div className="flex flex-wrap gap-3 pt-1">
										<Link
											href={`/blog/${featuredPost.slug}`}
											className="inline-flex h-9 items-center rounded-md bg-green-600 px-5 text-sm font-medium text-white transition-colors hover:bg-green-700"
										>
											Read More
										</Link>
										<BlogEditorLink
											className="inline-flex h-9 items-center rounded-md border border-white/30 bg-white/10 px-5 text-sm font-medium text-white transition-colors hover:bg-white/20"
											href={`/blog/admin/edit/${featuredPost.slug}`}
										>
											Edit article
										</BlogEditorLink>
									</div>
								</div>
							</div>
						</div>
					)}
				</div>
			</section>

			{/* Articles list */}
			<section className="w-full bg-stone-50 pb-16 pt-8 dark:bg-stone-900">
				<div className="container mx-auto max-w-6xl px-4 sm:px-6">
					<ArticlesHeading className="mb-2 text-2xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
						Recent Articles
					</ArticlesHeading>
					<div className="mb-8 h-1 w-12 rounded-full bg-green-500" />
					<BlogFeed key={featuredPost?.slug} posts={posts} nextCursor={nextCursor} />
				</div>
			</section>
		</>
	);
}
