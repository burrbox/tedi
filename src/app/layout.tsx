import "@/app/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import RootLayoutClient from "./layoutClient";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Analytics } from "@vercel/analytics/react";
import { env } from "@/env";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getCldImageUrl } from "next-cloudinary";

const logo = getCldImageUrl({ src: "logo", width: 72 });

export const metadata: Metadata = {
	title: {
		default: "TEDI - The Environmental Defense Initiative",
		template: "%s | TEDI - The Environmental Defense Initiative",
	},
	description: "We defend the environment.",
	icons: [{ rel: "icon", url: logo }],
	metadataBase: new URL(env.URL),
	openGraph: {
		type: "website",
		siteName: "The Environmental Defense Initiative",
		title: "The Environmental Defense Initiative",
		description: "We defend the environment.",
		url: env.URL,
	},
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${GeistSans.variable} dark:bg-stone-950`}>
			<head>
				<link rel="preconnect" href="https://res.cloudinary.com" />
			</head>
			<body className="font-sans antialiased">
				<RootLayoutClient>
					<div className="flex min-h-screen flex-col overflow-x-clip dark:bg-stone-900 dark:text-gray-100">
						<Header logo={logo} />
						<main className="grow pt-16">{children}</main>
						<Footer />
					</div>
				</RootLayoutClient>
				<SpeedInsights />
				<Toaster />
				<Analytics />
			</body>
		</html>
	);
}
