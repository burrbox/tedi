"use client";

import { SessionProvider } from "next-auth/react";

import { useEffect } from "react";
import { toast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import Link from "next/link";

const motionElements = "[data-aos]";

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
	useEffect(() => {
		const main = document.querySelector("main");
		if (!main || typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver((entries) => {
			for (const { target, isIntersecting } of entries) {
				if (isIntersecting && target instanceof HTMLElement) {
					target.style.setProperty("--reveal-delay", `${target.dataset.aosDelay ?? 0}ms`);
					target.style.setProperty("--reveal-duration", `${target.dataset.aosDuration ?? 600}ms`);
					target.setAttribute("data-revealed", "");
					observer.unobserve(target);
				}
			}
		});

		function updateObserved(node: Node, observe: boolean) {
			if (!(node instanceof Element)) return;
			const update = (element: Element) => {
				if (observe) observer.observe(element);
				else observer.unobserve(element);
			};
			if (node.matches(motionElements)) update(node);
			node.querySelectorAll(motionElements).forEach(update);
		}

		updateObserved(main, true);
		const mutations = new MutationObserver((records) => {
			for (const record of records) {
				record.removedNodes.forEach((node) => updateObserved(node, false));
				record.addedNodes.forEach((node) => updateObserved(node, true));
			}
		});
		mutations.observe(main, { childList: true, subtree: true });

		return () => {
			mutations.disconnect();
			observer.disconnect();
		};
	}, []);

	useEffect(() => {
		const timeout = window.setTimeout(() => {
			toast({
				title: "Enjoy our blogs?",
				description: "Submit your own article to be featured on our website!",
				duration: 5000,
				action: (
					<ToastAction altText="Apply">
						<Link href="https://docs.google.com/forms/d/e/1FAIpQLScPyNKW82l-B3YJypShgVB6m6WKZ4dqpyFsuzFvKhVdQPbmaA/viewform">
							Apply
						</Link>
					</ToastAction>
				),
			});
		}, 3000);
		return () => window.clearTimeout(timeout);
	}, []);

	return <SessionProvider>{children}</SessionProvider>;
}
