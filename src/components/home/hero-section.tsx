import { CloudinaryBackdrop, CloudinaryImage } from "@/components/cloudinary-image";
import Link from "next/link";

export function HeroSection() {
	return (
		<section className="home-hero relative isolate grid w-full items-center overflow-hidden bg-stone-200 px-3 py-10 sm:px-6 sm:py-12 lg:min-h-[min(70svh,50rem)] lg:px-8 lg:py-16 dark:bg-stone-800">
			<CloudinaryBackdrop src="nature/oh93nln39npdtzsyettf" eager fetchPriority="low" />
			<div className="home-hero-card mx-auto w-full max-w-[1400px] rounded-2xl bg-white/95 p-5 shadow-2xl sm:p-8 lg:p-10 dark:bg-stone-950/95">
				<div className="home-hero-grid grid items-center gap-6 md:grid-cols-2 md:gap-8 xl:gap-16">
					<div className="min-w-0 space-y-4 lg:space-y-6">
						<h1 className="break-words text-3xl font-bold tracking-tighter text-green-600 sm:text-4xl lg:text-[clamp(2.5rem,4.4vw,5rem)] dark:text-stone-100">
							The Environmental Defense Initiative
						</h1>
						<p className="max-w-xl text-base text-stone-600 sm:text-lg lg:text-xl dark:text-green-400">
							Our nonprofit organization is dedicated to preserving the natural world and creating a sustainable future
							for all.
						</p>
						<div className="flex flex-wrap gap-3">
							<Link
								href="/join-us"
								prefetch={false}
								className="inline-flex h-10 items-center justify-center rounded-md bg-green-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 lg:px-6"
							>
								Get Involved
							</Link>
							<Link
								href="/petitions"
								prefetch={false}
								className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:px-6"
							>
								Sign a Petition
							</Link>
						</div>
					</div>
					<CloudinaryImage
						src="cleanup2_rhiq2n"
						alt="TEDI team members at a community cleanup"
						width={640}
						height={360}
						crop="fill"
						gravity="center"
						sizes="(min-width: 1464px) 628px, (min-width: 1280px) calc(50vw - 104px), (min-width: 1024px) calc(50vw - 88px), (min-width: 768px) calc(50vw - 72px), (min-width: 640px) and (max-height: 500px) calc(50vw - 68px), (min-width: 640px) calc(100vw - 112px), calc(100vw - 64px)"
						loading="eager"
						fetchPriority="high"
						className="aspect-video w-full rounded-xl object-cover shadow-xl"
					/>
				</div>
			</div>
		</section>
	);
}
