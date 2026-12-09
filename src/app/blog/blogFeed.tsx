"use client";

import { CloudinaryClientWrapper } from "@/components/cloudinaryClientWrapper";
import { getBlogPage } from "@/lib/serverActions";
import { getPostAuthor } from "@/lib/utils";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type BlogPage = Awaited<ReturnType<typeof getBlogPage>>;

export default function BlogFeed({ posts: initialPosts, nextCursor: initialCursor }: BlogPage) {
	const [posts, setPosts] = useState(initialPosts);
	const [nextCursor, setNextCursor] = useState(initialCursor);
	const [isLoading, setIsLoading] = useState(false);
	const [hasError, setHasError] = useState(false);
	const requestedCursor = useRef<BlogPage["nextCursor"]>(null);
	const loadMoreButton = useRef<HTMLButtonElement>(null);

	const loadMore = useCallback(async () => {
		if (!nextCursor || requestedCursor.current === nextCursor) return;

		requestedCursor.current = nextCursor;
		setIsLoading(true);
		setHasError(false);
		try {
			const page = await getBlogPage(nextCursor);
			setPosts((currentPosts) => [...currentPosts, ...page.posts]);
			setNextCursor(page.nextCursor);
		} catch {
			setHasError(true);
		} finally {
			setIsLoading(false);
		}
	}, [nextCursor]);

	useEffect(() => {
		const button = loadMoreButton.current;
		if (!button || hasError || typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) void loadMore();
		});
		observer.observe(button);
		return () => observer.disconnect();
	}, [hasError, loadMore]);

	return (
		<>
			<div className="grid gap-8 sm:grid-cols-2">
				{posts.map((post) => {
					const author = getPostAuthor(post);

					return (
						<article
							key={post.slug}
							className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-stone-700 dark:bg-stone-800"
							data-aos="fade-up"
							data-aos-delay="100"
						>
							{post.image && (
								<Link className="block overflow-hidden" href={`/blog/${post.slug}`}>
									<div className="relative h-48 w-full">
										<Image
											className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
											src={post.image}
											fill
											sizes="(max-width: 640px) 100vw, 50vw"
											alt={post.title}
										/>
									</div>
								</Link>
							)}
							<div className="flex flex-1 flex-col p-6">
								<Link href={`/blog/${post.slug}`} className="hover:underline">
									<h3 className="mb-2 text-lg font-semibold text-stone-800 dark:text-stone-100">{post.title}</h3>
								</Link>
								<p className="mb-4 flex-1 text-sm text-stone-500 dark:text-stone-400">{post.summary}</p>
								<footer className="flex items-center gap-3">
									<CloudinaryClientWrapper
										className="shrink-0 rounded-full"
										src={author.image ?? "utter"}
										width={32}
										height={32}
										crop="thumb"
										gravity="face"
										alt={author.name ?? "Anonymous Author"}
									/>
									<div className="text-sm">
										<span className="font-medium text-stone-700 dark:text-stone-200">
											{author.name ?? "Anonymous Author"}
										</span>
										<span className="mx-1 text-stone-400">·</span>
										<time className="text-stone-400 dark:text-stone-500" dateTime={post.createdAt.toISOString()}>
											{format(post.createdAt, "MMM d, yyyy")}
										</time>
									</div>
								</footer>
							</div>
						</article>
					);
				})}
			</div>
			{nextCursor && (
				<div className="mt-8 flex flex-col items-center gap-3">
					{hasError && (
						<p role="alert" className="text-sm text-red-700 dark:text-red-300">
							Couldn’t load more articles.
						</p>
					)}
					<button
						ref={loadMoreButton}
						type="button"
						disabled={isLoading}
						onClick={() => {
							if (hasError) requestedCursor.current = null;
							void loadMore();
						}}
						className="rounded-md bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-70"
					>
						{isLoading ? "Loading articles…" : hasError ? "Try again" : "Load more articles"}
					</button>
				</div>
			)}
		</>
	);
}
