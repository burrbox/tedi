import { db } from "@/server/db";
import { NextResponse } from "next/server";

export async function POST(_req: Request, { params }: { params: { slug: string } }) {
	try {
		// Count views atomically without changing the article's publication metadata.
		const result = await db.$runCommandRaw({
			findAndModify: "Post",
			query: { slug: params.slug },
			update: [{ $set: { views: { $add: [{ $ifNull: ["$views", 0] }, 1] } } }],
			new: true,
			fields: { _id: 0, views: 1 },
		});
		const post = result.value;
		const views = post && typeof post === "object" && !Array.isArray(post) ? post.views : 0;
		return NextResponse.json({ views: typeof views === "number" ? views : 0 });
	} catch {
		return NextResponse.json({ views: 0 }, { status: 200 });
	}
}

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
	try {
		const post = await db.post.findFirst({
			where: { slug: params.slug },
			select: { views: true },
		});
		return NextResponse.json({ views: post?.views ?? 0 });
	} catch {
		return NextResponse.json({ views: 0 }, { status: 200 });
	}
}
