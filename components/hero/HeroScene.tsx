import Image from "next/image";
import { useEffect, useRef } from "react";
import type { HeroControls } from "./types";
import type { HeroRenderer } from "./gpu/renderer";

type HeroSceneProps = {
	/** Receives the scene controls once the GPU is live, and null when it goes away. */
	onReady: (controls: HeroControls | null) => void;
	onFallback: () => void;
};

const DESKTOP_PARTICLES = 160_000;
const MOBILE_PARTICLES = 60_000;

/** Owns the WebGPU renderer lifecycle. Falls back silently: the static hero stays behind it. */
export function HeroScene({ onReady, onFallback }: HeroSceneProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const posterRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		let renderer: HeroRenderer | null = null;
		let observer: IntersectionObserver | null = null;
		let cancelled = false;

		const onVisibilityChange = () => {
			if (document.hidden) renderer?.stop();
			else renderer?.start();
		};

		void (async () => {
			try {
				const { createHeroRenderer, isWebGpuAvailable } = await import("./gpu/renderer");
				if (!isWebGpuAvailable()) {
					onFallback();
					return;
				}
				renderer = await createHeroRenderer({
					canvas,
					portraitUrl: "/afaya-portrait.jpg",
					particleCount: window.innerWidth < 900 ? MOBILE_PARTICLES : DESKTOP_PARTICLES,
					onDeviceLost: onFallback,
				});
				if (cancelled) {
					renderer.destroy();
					renderer = null;
					return;
				}
				onReady({ setProgress: renderer.setProgress, setPointer: renderer.setPointer });
				canvas.dataset.ready = "true";
				if (posterRef.current) posterRef.current.dataset.done = "true";

				// Only burn GPU while the stage is on screen.
				observer = new IntersectionObserver(
					(entries) => {
						const visible = entries.some((entry) => entry.isIntersecting);
						if (visible && !document.hidden) renderer?.start();
						else renderer?.stop();
					},
					{ rootMargin: "10% 0px" },
				);
				observer.observe(canvas);
				document.addEventListener("visibilitychange", onVisibilityChange);
				renderer.start();
			} catch (error) {
				if (process.env.NODE_ENV !== "production") console.warn("hero scene disabled:", error);
				onFallback();
			}
		})();

		return () => {
			cancelled = true;
			onReady(null);
			observer?.disconnect();
			document.removeEventListener("visibilitychange", onVisibilityChange);
			renderer?.destroy();
		};
	}, [onReady, onFallback]);

	return (
		<>
			{/* Placeholder while the GPU warms up, so the stage is never an empty box. */}
			<div className="hero-poster" ref={posterRef} aria-hidden="true">
				<Image src="/afaya-portrait.jpg" alt="" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
			</div>
			<canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
		</>
	);
}
