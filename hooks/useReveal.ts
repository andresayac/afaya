import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element once it enters the viewport. One observer for
 * the whole page; elements are unobserved after their first reveal.
 */
export function useReveal() {
	useEffect(() => {
		const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
		if (targets.length === 0) return;

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			targets.forEach((target) => (target.dataset.reveal = "shown"));
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					(entry.target as HTMLElement).dataset.reveal = "shown";
					observer.unobserve(entry.target);
				});
			},
			{ rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
		);

		targets.forEach((target) => observer.observe(target));
		return () => observer.disconnect();
	}, []);
}
