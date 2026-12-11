"use server";

import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import Stripe from "stripe";
import { env } from "@/env";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import { petitions } from "@/lib/petitions";
import { format } from "date-fns";
import { getCldImageUrl } from "next-cloudinary";
import { getPostAuthor } from "@/lib/utils";

const blogCursorSchema = z.object({ createdAt: z.date(), slug: z.string().min(1) });
const blogPageSize = 8;

export async function getBlogPage(cursor?: z.infer<typeof blogCursorSchema>) {
	const before = blogCursorSchema.optional().parse(cursor);
	const results = await db.post.findMany({
		where: before && {
			OR: [{ createdAt: { lt: before.createdAt } }, { createdAt: before.createdAt, slug: { lt: before.slug } }],
		},
		orderBy: [{ createdAt: "desc" }, { slug: "desc" }],
		take: blogPageSize + 1,
		select: { title: true, summary: true, slug: true, image: true, author: true, createdAt: true },
	});
	const last = results[blogPageSize - 1];
	const nextCursor = results.length > blogPageSize && last ? { createdAt: last.createdAt, slug: last.slug } : null;
	const posts = results.slice(0, blogPageSize).map((post) => {
		const author = getPostAuthor(post);
		return {
			title: post.title,
			summary: post.summary,
			slug: post.slug,
			image: post.image,
			publishedAt: post.createdAt.toISOString(),
			publishedDate: format(post.createdAt, "MMM d, yyyy"),
			authorName: author.name,
			authorAvatar: getCldImageUrl({
				src: author.image ?? "utter",
				width: 64,
				height: 64,
				crop: "thumb",
				gravity: "face",
			}),
		};
	});
	return { posts, nextCursor };
}

export async function getPostsFull() {
	return db.post.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getPost(slug: string) {
	return db.post.findUnique({ where: { slug } });
}

export async function addEmailSubscription(email: string) {
	await db.subscription.create({ data: { email: z.string().email().parse(email) } });

	try {
		const privateKey = env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, "");

		const serviceAccountAuth = new JWT({
			email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
			key: privateKey,
			scopes: ["https://www.googleapis.com/auth/spreadsheets"],
		});

		const doc = new GoogleSpreadsheet(env.PETITION_SHEET_ID, serviceAccountAuth);
		await doc.loadInfo();
		const sheet = doc.sheetsByIndex[2]!;
		await sheet.addRow({ email, createdAt: new Date().toISOString() });
	} catch (error) {
		console.error("Error saving email subscription to Google Sheets:", error);
	}
}

export async function upsertArticle(
	oldSlug: string,
	article: {
		title: string;
		content: string;
		slug: string;
		summary: string;
		author: string;
		editor: string;
		image: string;
	},
) {
	const session = await auth();
	if (!session || !["editor", "admin"].includes(session.user.role)) redirect("/unauthorized");

	await db.post.upsert({
		create: article,
		update: article,
		where: { slug: oldSlug },
	});
	revalidatePath("/blog");
	revalidatePath(`/blog/${oldSlug}`);
	if (oldSlug !== article.slug) revalidatePath(`/blog/${article.slug}`);
	revalidatePath("/sitemap.xml");
	revalidatePath("/api/rss");
}

const petitionSignatureSchema = z.object({
	firstName: z.string().trim().min(1).max(100),
	lastName: z.string().trim().min(1).max(100),
	email: z.string().trim().email().max(254),
	address: z.string().trim().min(1).max(300),
	zipCode: z
		.string()
		.trim()
		.regex(/^\d{5}(-\d{4})?$/),
	message: z.string().trim().max(2000).default(""),
});

export async function savePetitionSignature(name: string, formData: FormData) {
	const petition = petitions.find((petition) => petition.name === name);
	if (!petition) return { error: "This petition is unavailable." };

	const signature = petitionSignatureSchema.safeParse(Object.fromEntries(formData));
	if (!signature.success) return { error: "Please review the required fields and enter a valid email and ZIP code." };

	try {
		const privateKey = env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, "");

		const serviceAccountAuth = new JWT({
			email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
			key: privateKey,
			scopes: ["https://www.googleapis.com/auth/spreadsheets"],
		});

		const doc = new GoogleSpreadsheet(env.PETITION_SHEET_ID, serviceAccountAuth);
		await doc.loadInfo();
		const sheet = doc.sheetsByIndex[0];
		if (!sheet) throw new Error("Petition signature worksheet is missing");

		const row = { ...signature.data, name: petition.name, createdAt: new Date().toISOString() };
		await sheet.loadHeaderRow();
		const missingHeaders = Object.keys(row).filter((header) => !sheet.headerValues.includes(header));
		if (missingHeaders.length) throw new Error(`Missing signature columns: ${missingHeaders.join(", ")}`);
		await sheet.addRow(row, { raw: true, insert: true });
		return { error: null };
	} catch (error) {
		console.error(
			`Error saving ${petition.name} petition signature:`,
			error instanceof Error ? error.message : "Unknown error",
		);
		return { error: "We couldn’t save your signature. Please try again." };
	}
}

export async function saveJoinUsForm(data: {
	firstName: string;
	lastName: string;
	phone: string;
	email: string;
	address: string;
	birthday: string;
	gender: string;
	team: boolean;
}) {
	try {
		// const session = await auth();
		// if (!session) redirect("/signin");

		const privateKey = env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, ""); // Remove any quotes

		const serviceAccountAuth = new JWT({
			email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
			key: privateKey,
			scopes: ["https://www.googleapis.com/auth/spreadsheets"],
		});

		const doc = new GoogleSpreadsheet(env.PETITION_SHEET_ID, serviceAccountAuth);
		await doc.loadInfo(); // loads document properties and worksheets
		const sheet = doc.sheetsByIndex[1]!; // or use `doc.sheetsById[id]` or `doc.sheetsByTitle[title]`
		await sheet.addRow({ ...data, createdAt: new Date().toISOString() });
	} catch (error) {
		console.error("Error saving join us form:", error);
		throw new Error("Failed to save form. Please try again later.");
	}
}

export async function savePetitionSuggestion(data: {
	name: string;
	email: string;
	suggestion: string;
	level: "local" | "state" | "national";
}) {
	try {
		const privateKey = env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, "");

		const serviceAccountAuth = new JWT({
			email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
			key: privateKey,
			scopes: ["https://www.googleapis.com/auth/spreadsheets"],
		});

		const doc = new GoogleSpreadsheet(env.PETITION_SHEET_ID, serviceAccountAuth);
		await doc.loadInfo();

		console.log("Available sheets:");
		doc.sheetsByIndex.forEach((sheet, index) => {
			console.log(`Sheet ${index}: "${sheet.title}"`);
		});

		const sheet = doc.sheetsByIndex[3]!;
		console.log(`Using sheet: "${sheet.title}" (index 3)`);
		await sheet.addRow({ ...data, createdAt: new Date().toISOString() });
	} catch (error) {
		console.error("Error saving petition suggestion:", error);
		throw new Error("Failed to save suggestion. Please try again later.");
	}
}

export async function stripeDonation() {
	const session = await auth();

	const stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });
	const prices = await stripe.prices.list({ lookup_keys: ["donation"], expand: ["data.product"] });

	if (!prices.data[0]) redirect("/error?error=StripeError");

	const stripeSession = await stripe.checkout.sessions.create({
		payment_method_types: ["card"],
		mode: "payment",
		cancel_url: `${env.URL}/pricing`,
		success_url: `${env.URL}/blog`,
		line_items: [{ price: prices.data[0].id, quantity: 1 }],
		customer_email: session?.user.email ?? undefined,
	});

	redirect(stripeSession.url!);
}
