import { useEffect, useRef, useState } from "react";

/**
 * Hook that reveals an element when it enters the viewport.
 * Returns a ref to attach and a boolean indicating visibility.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
	const ref = useRef<T>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		if (typeof IntersectionObserver === "undefined") {
			setVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ threshold }
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, [threshold]);

	return { ref, visible };
}
