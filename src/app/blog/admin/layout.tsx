import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
	robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
	const session = await auth();

	if (!session) redirect("/signin?redirect=/blog");
	if (!["editor", "admin"].includes(session.user.role)) redirect("/unauthorized");

	return <>{children}</>;
}
