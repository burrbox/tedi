"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

export function BlogEditorLink(props: React.ComponentProps<typeof Link>) {
	const { data } = useSession();
	const role = data?.user?.role;
	if (role !== "editor" && role !== "admin") return null;

	return <Link {...props} prefetch={false} />;
}
