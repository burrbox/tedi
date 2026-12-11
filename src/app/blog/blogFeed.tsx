"use client";

import { getBlogPage } from "@/lib/serverActions";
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
				{posts.map((post) => (
					<article
						key={post.slug}
						className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-stone-700 dark:bg-stone-800"
						data-aos="fade-up"
						data-aos-delay="100"
					>
						{post.image && (
							<Link
								className="block overflow-hidden"
								href={`/blog/${post.slug}`}
								prefetch={false}
								aria-label={post.title}
							>
								<div className="relative h-48 w-full">
									<Image
										className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
										src={post.image}
										fill
										sizes="(min-width: 1152px) 536px, (min-width: 640px) calc(50vw - 40px), calc(100vw - 32px)"
										alt=""
									/>
								</div>
							</Link>
						)}
						<div className="flex flex-1 flex-col p-6">
							<Link href={`/blog/${post.slug}`} prefetch={false} className="hover:underline">
								<h3 className="mb-2 text-lg font-semibold text-stone-800 dark:text-stone-100">{post.title}</h3>
							</Link>
							<p className="mb-4 flex-1 text-sm text-stone-500 dark:text-stone-400">{post.summary}</p>
							<footer className="flex items-center gap-3">
								<Image
									className="shrink-0 rounded-full"
									src={post.authorAvatar}
									unoptimized
									width={32}
									height={32}
									alt=""
								/>
								<div className="text-sm">
									<span className="font-medium text-stone-700 dark:text-stone-200">{post.authorName}</span>
									<span className="mx-1 text-stone-400">·</span>
									<time className="text-stone-400 dark:text-stone-500" dateTime={post.publishedAt}>
										{post.publishedDate}
									</time>
								</div>
							</footer>
						</div>
					</article>
				))}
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
