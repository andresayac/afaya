import { useEffect, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#";

/**
 * Decodes `text` with a scramble/hacker effect on mount.
 * Respects prefers-reduced-motion (renders text directly).
 */
export function useScramble(text: string, duration = 1200) {
	const [output, setOutput] = useState(text);

	useEffect(() => {
		if (typeof window === "undefined") return;

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduced) {
			setOutput(text);
			return;
		}

		let frame: number;
		const start = performance.now();

		const tick = (now: number) => {
			const progress = Math.min((now - start) / duration, 1);
			const revealed = Math.floor(progress * text.length);
			let out = "";

			for (let i = 0; i < text.length; i++) {
				const ch = text[i];
				if (ch === " ") {
					out += " ";
					continue;
				}
				out += i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
			}

			setOutput(out);
			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			} else {
				setOutput(text);
			}
		};

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [text, duration]);

	return output;
}
