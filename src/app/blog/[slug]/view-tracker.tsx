"use client";

import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";

export function ViewTracker({ slug, initialViews }: { slug: string; initialViews: number }) {
	const [views, setViews] = useState(initialViews);
	const request = useRef<{ slug: string; views: Promise<number> }>();

	useEffect(() => {
		if (request.current?.slug !== slug) {
			request.current = {
				slug,
				views: fetch(`/api/posts/${encodeURIComponent(slug)}/views`, { method: "POST" })
					.then((response) => response.json() as Promise<{ views: number }>)
					.then((data) => data.views),
			};
		}
		let active = true;
		void request.current.views
			.then((count) => {
				if (active) setViews(count);
			})
			.catch(() => null);
		return () => {
			active = false;
		};
	}, [slug]);

	return (
		<span className="flex items-center gap-1 text-sm text-white/70">
			<Eye className="h-3.5 w-3.5" />
			{views.toLocaleString()}
		</span>
	);
}
