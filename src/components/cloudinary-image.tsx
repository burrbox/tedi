import { getCldImageUrl } from "next-cloudinary";
import type { ComponentPropsWithoutRef } from "react";

type CloudinaryOptions = Parameters<typeof getCldImageUrl>[0];
type ImageProps = Omit<ComponentPropsWithoutRef<"img">, "srcSet" | "src" | "alt" | "width" | "height"> &
	Pick<CloudinaryOptions, "crop" | "gravity"> & {
		src: string;
		alt: string;
		width: number | string;
		height: number | string;
	};

export function CloudinaryImage({
	src,
	alt,
	width,
	height,
	sizes,
	crop,
	gravity,
	fetchPriority,
	loading = "lazy",
	...props
}: ImageProps) {
	const imageWidth = Number(width);
	const imageHeight = Number(height);
	const url = (targetWidth: number) =>
		getCldImageUrl({
			src,
			crop,
			gravity,
			width: targetWidth,
			height: Math.round((targetWidth * imageHeight) / imageWidth),
		});
	const maxWidth = imageWidth * 2;
	const widths = [256, 384, 512, 640, 768, 960, 1024, 1200, 1440, 1920].filter((size) => size < maxWidth);
	const srcSet = sizes
		? [...widths, maxWidth].map((size) => `${url(size)} ${size}w`).join(", ")
		: `${url(imageWidth)} 1x, ${url(maxWidth)} 2x`;

	return (
		// Cloudinary generates the variants directly, including format negotiation.
		// eslint-disable-next-line @next/next/no-img-element
		<img
			{...props}
			fetchPriority={fetchPriority}
			alt={alt}
			width={imageWidth}
			height={imageHeight}
			loading={loading}
			decoding="async"
			sizes={sizes}
			srcSet={srcSet}
			src={url(imageWidth)}
		/>
	);
}

export function CloudinaryBackdrop({
	src,
	eager = false,
	fetchPriority = eager ? "high" : undefined,
	tall = false,
	sticky = false,
}: {
	src: string;
	eager?: boolean;
	fetchPriority?: ImageProps["fetchPriority"];
	tall?: boolean;
	sticky?: boolean;
}) {
	const url = (width: number, aspectRatio: number) =>
		getCldImageUrl({
			src,
			width,
			height: Math.round(width / aspectRatio),
			crop: "fill",
			gravity: "center",
			quality: "auto:eco",
		});
	const candidates = (widths: number[], aspectRatio: number) =>
		widths.map((width) => `${url(width, aspectRatio)} ${width}w`).join(", ");
	const mobileRatio = tall ? 0.6 : 0.8;

	return (
		<div className="pointer-events-none absolute inset-0 -z-10">
			<picture className={sticky ? "sticky top-0 block h-svh max-h-full" : "block h-full"}>
				<source
					media="(min-width: 768px), (min-width: 640px) and (orientation: landscape)"
					srcSet={candidates([768, 1024, 1440, 1920], tall ? 4 / 3 : 2)}
					sizes="100vw"
				/>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					alt=""
					loading={eager ? "eager" : "lazy"}
					fetchPriority={fetchPriority}
					decoding="async"
					sizes="100vw"
					srcSet={candidates([384, 640, 768, 960], mobileRatio)}
					src={url(768, mobileRatio)}
					className="h-full w-full object-cover"
				/>
			</picture>
		</div>
	);
}
