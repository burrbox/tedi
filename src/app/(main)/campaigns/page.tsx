import { type Metadata } from "next";
import { getCldOgImageUrl } from "next-cloudinary";
import { env } from "@/env";
import { CloudinaryBackdrop, CloudinaryImage } from "@/components/cloudinary-image";
import Image from "next/image";
import Link from "next/link";
import CampaignsCarousel from "./campaignsCarousel";
import { SectionBadge } from "@/components/ui/section-badge";
import { CityRankings } from "@/components/campaigns/city-rankings";
import cedarCreekPhoto from "@/assets/campaigns/cedar-creek.webp";
import sanAntonioPhoto from "@/assets/campaigns/san-antonio.webp";

export const metadata: Metadata = {
	title: "Campaigns",
	description: "Learn about our campaigns.",
	alternates: { canonical: `${env.URL}/campaigns` },
	openGraph: {
		siteName: "The Environmental Defense Initiative",
		url: `${env.URL}/campaigns`,
		title: "Campaigns - TEDI",
		type: "website",
		description: "Learn about our campaigns",
		images: {
			url: getCldOgImageUrl({ src: "nature/tallForest" }),
			width: 1200,
			height: 627,
			alt: "An image of the Redwood Forest",
		},
	},
};

const localCampaigns = [
	{
		city: "San Antonio",
		description:
			"TEDI’s San Antonio policy team is calling for a Data Center Development Policy that protects air and water in West San Antonio, particularly near Westover Hills and Potranco Road. The team wants the city to limit unnecessary diesel generator testing, require public reporting on emissions and water use, and conduct regular compliance reviews. It also wants residents to have a meaningful role in reviewing proposed projects and raising concerns.",
		photo: sanAntonioPhoto,
		alt: "Henry B. González Convention Center in San Antonio",
		credit: "David R. Tribble via Wikimedia Commons",
		creditUrl: "https://commons.wikimedia.org/wiki/File:SanAntonio-Henry-B-Gonzalez-Center-1608.jpg",
		license: { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
		petitionUrl: "/petitions#san-antonio",
	},
	{
		city: "Houston",
		description:
			"TEDI’s Houston policy team is supporting Cedar Creek residents in Bastrop County as EdgeConneX develops data centers along FM 535. The team is reviewing the project’s water service agreement and helping residents share concerns about water use and electricity reliability at public hearings. It is also advocating for water conservation, public reporting on water and electricity use, and clear agreements on who pays for infrastructure upgrades.",
		photo: cedarCreekPhoto,
		alt: "A wooded shoreline reflected in a lake in Bastrop County",
		credit: "THLA Staff, ‘Explore Bastrop County!’",
		creditUrl: "https://texaslodging.com/explore-bastrop-county/",
		petitionUrl: "/petitions#houston",
	},
];

export default function Campaigns() {
	return (
		<>
			{/* Hero */}
			<section className="relative isolate flex min-h-[55svh] w-full items-center bg-stone-800">
				<CloudinaryBackdrop src="nature/cqdwyikqyeqqfwemsrek" eager />
				<div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/65" />
				<div className="container relative z-10 px-4 py-20 text-center md:py-32">
					<h1 className="mb-4 text-5xl font-bold text-white drop-shadow-md md:text-6xl">Campaigns</h1>
					<p className="text-xl text-white/90 drop-shadow">Find out how you can help your local community</p>
				</div>
			</section>

			<section className="w-full py-12 md:py-16" aria-labelledby="local-policy-campaigns">
				<div className="container px-4 md:px-6">
					<h2
						id="local-policy-campaigns"
						className="mb-6 text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400"
					>
						Local Policy Campaigns
					</h2>
					<div className="grid gap-8 md:grid-cols-2">
						{localCampaigns.map((campaign) => (
							<article
								key={campaign.city}
								className="flex flex-col overflow-hidden rounded-xl bg-stone-50 shadow-sm dark:bg-stone-800"
							>
								<figure>
									<Image
										src={campaign.photo}
										alt={campaign.alt}
										sizes="(min-width: 1400px) 663px, (min-width: 768px) calc(50vw - 37px), calc(100vw - 34px)"
										className="aspect-[3/2] w-full object-cover"
									/>
									<figcaption className="px-5 pt-3 text-sm text-stone-600 dark:text-stone-300">
										Photo by{" "}
										<a href={campaign.creditUrl} className="underline">
											{campaign.credit}
										</a>
										{campaign.license && (
											<>
												{" · "}
												<a href={campaign.license.url} className="underline">
													{campaign.license.name}
												</a>
												{" · Resized"}
											</>
										)}
									</figcaption>
								</figure>
								<div className="flex flex-1 flex-col items-start gap-4 p-5 sm:p-6">
									<h3 className="text-2xl font-semibold text-green-700 dark:text-green-400">{campaign.city}</h3>
									<p className="text-stone-600 dark:text-stone-300">{campaign.description}</p>
									<Link
										href={campaign.petitionUrl}
										className="mt-auto inline-flex min-h-10 items-center rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
									>
										Sign the {campaign.city} petition
									</Link>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* Sustainable Merchandise */}
			<section className="w-full pt-6 md:pt-12">
				<div className="container grid items-center gap-8 px-4 py-10 md:px-6 lg:grid-cols-2 lg:gap-12">
					<CloudinaryImage
						src="tshirtcampaign_n1edai"
						width="600"
						sizes="(min-width: 1300px) 600px, (min-width: 1024px) calc(50vw - 48px), (min-width: 648px) 600px, calc(100vw - 32px)"
						height="600"
						alt="Sustainable merchandise including eco-friendly t-shirts and tote bags"
						className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-lg sm:w-full"
					/>
					<div className="space-y-4">
						<SectionBadge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
							Current Campaign
						</SectionBadge>
						<h2 className="text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400">
							Sustainable Merchandise Fundraiser
						</h2>
						<p className="text-stone-600 md:text-lg dark:text-stone-300">
							Combat fast fashion and excessive textile waste with TEDI&apos;s Sustainable Merchandise Fundraiser!
							We&apos;ve partnered with TapStitch to offer affordable, ethically-sourced clothing options including
							t-shirts, sweaters, hoodies, and tote bags. All products are made from eco-friendly fabrics and nontoxic
							dyes, with packaging made from recycled materials.
						</p>
						<p className="text-sm text-stone-500 dark:text-stone-400">
							Help us promote this fundraiser to make even bigger and BOLDER environmental actions possible! Share with
							friends, family, and your community.
						</p>
						<Link
							href="https://www.etsy.com/shop/tedinitiative/"
							className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-8 text-sm font-medium text-white transition-colors hover:bg-blue-700"
						>
							Buy Here
						</Link>
					</div>
				</div>
				<div className="w-full bg-stone-100 py-8 md:py-12 lg:py-16 dark:bg-stone-800">
					<div className="container grid grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-2">
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">Eco-Friendly Materials</h3>
							<p className="text-stone-600 dark:text-stone-300">
								All clothing products are made from sustainable, eco-friendly fabrics using nontoxic dyes. Our partner
								TapStitch ensures every item meets high environmental and ethical standards.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Partner:</strong> TapStitch — committed to
								sustainable fashion and ethical manufacturing
							</p>
						</div>
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">Community Impact</h3>
							<p className="text-stone-600 dark:text-stone-300">
								Every purchase supports TEDI&apos;s mission to host bigger environmental actions. Help us spread the
								word by sharing our store link, reposting on social media, and putting up flyers in your community.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Available Items:</strong> T-shirts, sweaters,
								hoodies, and tote bags at affordable prices
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* College Sustainability Initiative */}
			<section className="w-full pt-6 md:pt-12">
				<div className="container grid items-center gap-8 px-4 py-10 md:px-6 lg:grid-cols-2 lg:gap-12">
					<div className="space-y-4 lg:order-first">
						<SectionBadge>Fall Campaign</SectionBadge>
						<h2 className="text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400">
							College Sustainability Initiative
						</h2>
						<p className="text-stone-600 md:text-lg dark:text-stone-300">
							Take action for a greener campus! The College Sustainability Initiative challenges students to host an
							environmental campaign at their local college. From tree planting to reverse vending machine challenge,
							TEDI has listed many different ideas ranked from easy to challenging that encourages students to raise
							awareness about different environmental issues.
						</p>
						<p className="text-sm text-stone-500 dark:text-stone-400">
							*All of our campaign toolkits are available publicly on the website for anyone to download and use for
							their own community initiatives.
						</p>
					</div>
					<CloudinaryImage
						src="nature/qneh8sn9n3xcb9daktfj"
						width="600"
						sizes="(min-width: 1300px) 600px, (min-width: 1024px) calc(50vw - 48px), (min-width: 648px) 600px, calc(100vw - 32px)"
						height="400"
						alt="College Sustainability Initiative - hands drawing peace signs with chalk on pavement"
						className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-lg sm:w-full"
					/>
				</div>
				<div className="w-full bg-stone-100 py-8 md:py-12 lg:py-16 dark:bg-stone-800">
					<div className="container grid grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-2">
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">
								Reverse Vending Machine Challenge
							</h3>
							<p className="text-stone-600 dark:text-stone-300">
								Students can participate in recycling challenges using reverse vending machines to recycle rigid plastic
								containers, promoting circular economy practices on campus.
							</p>
							<a
								href="https://www.recyclingtoday.com/news/olyns-mars-partner-reverse-vending-machine-challenge/"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
							>
								Olyns, Mars partner to recycle rigid plastic candy containers →
							</a>
						</div>
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">Tree Planting Initiatives</h3>
							<p className="text-stone-600 dark:text-stone-300">
								Organize campus tree planting events to increase green spaces, improve air quality, and create lasting
								environmental impact in your college community.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Pollinator Campaign */}
			<section className="w-full pt-6 md:pt-12">
				<div className="container grid items-center gap-8 px-4 py-10 md:px-6 lg:grid-cols-2 lg:gap-12">
					<CloudinaryImage
						src="bee_fhkq1l"
						width="600"
						sizes="(min-width: 1300px) 600px, (min-width: 1024px) calc(50vw - 48px), (min-width: 648px) 600px, calc(100vw - 32px)"
						height="400"
						alt="A bee pollinator on a flower"
						className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-lg sm:w-full"
					/>
					<div className="space-y-4">
						<SectionBadge>Past Campaign</SectionBadge>
						<h2 className="text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400">Pollinator Campaign</h2>
						<p className="text-stone-600 md:text-lg dark:text-stone-300">
							Join the movement to restore native plants and support pollinators—one seed at a time! Hosting your own
							seed spreading campaign is easy, fun, and impactful. All you need is a handheld salt sprinkler, native
							seeds, and some green space.
						</p>
						<a
							href="https://docs.google.com/document/d/1x0GCtd_Gr5aV39RxFEp5emQ-OSQ_Tpf3XMmHvFlG2Kg/edit?usp=drivesdk"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center text-sm font-medium text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
						>
							View Campaign Toolkit →
						</a>
					</div>
				</div>
				<div className="w-full bg-stone-100 py-8 md:py-12 lg:py-16 dark:bg-stone-800">
					<div className="container grid grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-2">
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">
								Seed Sculptures in Downsview Park
							</h3>
							<p className="text-stone-600 dark:text-stone-300">
								We created seed sculptures by embedding seeds into clay and then distributed them throughout Downsview
								Park to encourage natural growth and environmental restoration.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Location:</strong> Downsview Park, Toronto, ON ·{" "}
								<strong className="text-stone-700 dark:text-stone-300">Date:</strong> May 21, 2025
							</p>
						</div>
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">
								Wildflower Planting in Hopewell Junction
							</h3>
							<p className="text-stone-600 dark:text-stone-300">
								Plant one seed for every follower and every 10 likes gained on Instagram and TikTok.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Location:</strong> Hopewell Junction, NY ·{" "}
								<strong className="text-stone-700 dark:text-stone-300">Date:</strong> Aug 1–31, 2025
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Youth Sustainability Workshop */}
			<section className="w-full pt-6 md:pt-12">
				<div className="container grid items-center gap-8 px-4 py-10 md:px-6 lg:grid-cols-2 lg:gap-12">
					<div className="space-y-4">
						<SectionBadge>Past Campaign</SectionBadge>
						<h2 className="text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400">
							Youth Sustainability Workshop Campaign
						</h2>
						<p className="text-stone-600 md:text-lg dark:text-stone-300">
							TEDI hosted a crafts workshop to educate youth on the importance of sustainability. Read on to find out
							how you could host one yourself and double the impact!
						</p>
					</div>
					<CloudinaryImage
						src="other/xgusyuyln9ry0rhojhmx"
						width="600"
						sizes="(min-width: 1300px) 600px, (min-width: 1024px) calc(50vw - 48px), (min-width: 648px) 600px, calc(100vw - 32px)"
						height="400"
						alt="A sidewalk covered in chalk art"
						className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-lg sm:w-full"
					/>
				</div>
				<div className="w-full bg-stone-100 py-8 md:py-12 lg:py-16 dark:bg-stone-800">
					<div className="container grid grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-2">
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">HJ Chalking Event</h3>
							<p className="text-stone-600 dark:text-stone-300">
								We decorated the sidewalks of East Fishkill Rec with spring chalk art and made flower crowns and other
								nature-related crafts for kids.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Location:</strong> Hopewell Junction, NY ·{" "}
								<strong className="text-stone-700 dark:text-stone-300">Date:</strong> March 29, 2025
							</p>
						</div>
						<div className="space-y-3">
							<h3 className="text-xl font-semibold text-green-600 dark:text-green-400">
								Elementary School Visits in Toronto
							</h3>
							<p className="text-stone-600 dark:text-stone-300">
								We delivered interactive presentations about waste energy management, discussed recent environmental
								news, collaborated with school Eco Councils, and provided opportunities for students to learn about
								environmental stewardship.
							</p>
							<p className="text-sm text-stone-500 dark:text-stone-400">
								<strong className="text-stone-700 dark:text-stone-300">Location:</strong> Multiple Elementary Schools,
								Toronto GTA · <strong className="text-stone-700 dark:text-stone-300">Dates:</strong> April 22–25, 2025
							</p>
						</div>
					</div>
				</div>
			</section>

			<CityRankings />
			<CampaignsCarousel />
		</>
	);
}
