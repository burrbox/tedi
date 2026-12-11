import { getImageProps } from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkUnwrapImages from "remark-unwrap-images";
import rehypeRaw from "rehype-raw";

const components: Components = {
	h1({ node: _node, ...props }) {
		return <h2 {...props} />;
	},
	img({ node: _node, src, alt = "", srcSet, ...props }) {
		if (!src) return null;

		const optimized =
			!srcSet &&
			src.startsWith("https://res.cloudinary.com/") &&
			getImageProps({
				src,
				alt,
				width: 510,
				height: 510,
				sizes: "(min-width: 672px) 490px, 75vw",
			}).props;

		return (
			// Keep original dimensions when supplied by the article.
			// eslint-disable-next-line @next/next/no-img-element
			<img
				className="w-full"
				{...props}
				loading="lazy"
				decoding="async"
				sizes={optimized ? optimized.sizes : props.sizes}
				srcSet={optimized ? optimized.srcSet : srcSet}
				src={optimized ? optimized.src : src}
				alt={alt}
			/>
		);
	},
	table({ node: _node, ...props }) {
		return (
			<div className="overflow-x-auto">
				<table {...props} />
			</div>
		);
	},
};

export function Mdx({ content }: { content: string }) {
	return (
		<article className="mdx prose mx-auto break-words p-2 text-left leading-normal dark:prose-invert prose-h2:text-2xl prose-a:text-blue-600 prose-a:underline prose-td:border-2 prose-td:border-gray-500 prose-td:p-2 prose-img:mx-auto prose-img:my-0 prose-img:w-3/4 dark:prose-td:border-white">
			<ReactMarkdown
				remarkPlugins={[remarkGfm, remarkUnwrapImages]}
				rehypePlugins={[rehypeRaw]}
				components={components}
			>
				{content}
			</ReactMarkdown>
		</article>
	);
}
