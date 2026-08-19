import Image from "next/image";
import { useEffect, useRef } from "react";
import type { HeroControls, HeroRenderer } from "./types";

type HeroSceneProps = {
	/** Receives the scene controls once a renderer is live, and null when it goes away. */
	onReady: (controls: HeroControls | null) => void;
	onFallback: () => void;
};

const GPU_PARTICLES = { desktop: 160_000, mobile: 60_000 };
const CANVAS_PARTICLES = { desktop: 4_800, mobile: 2_400 };

const pick = (counts: { desktop: number; mobile: number }) =>
	window.innerWidth < 900 ? counts.mobile : counts.desktop;

/**
 * Runs the scene on whatever the browser can offer: WebGPU first, canvas 2D when there is
 * no GPU adapter, and the static hero if even that fails.
 */
export function HeroScene({ onReady, onFallback }: HeroSceneProps) {
	const gpuCanvasRef = useRef<HTMLCanvasElement>(null);
	const canvas2dRef = useRef<HTMLCanvasElement>(null);
	const posterRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const gpuCanvas = gpuCanvasRef.current;
		const canvas2d = canvas2dRef.current;
		if (!gpuCanvas || !canvas2d) return;

		let renderer: HeroRenderer | null = null;
		let observer: IntersectionObserver | null = null;
		let cancelled = false;

		const onVisibilityChange = () => {
			if (document.hidden) renderer?.stop();
			else renderer?.start();
		};

		const note = (message: string, error: unknown) => {
			if (process.env.NODE_ENV !== "production") console.info(message, error);
		};

		/** Each renderer owns its own canvas: a canvas keeps the first context it is given. */
		const build = async (): Promise<{ renderer: HeroRenderer; canvas: HTMLCanvasElement } | null> => {
			try {
				const { createHeroRenderer, isWebGpuAvailable } = await import("./gpu/renderer");
				if (!isWebGpuAvailable()) throw new Error("navigator.gpu missing");
				return {
					renderer: await createHeroRenderer({
						canvas: gpuCanvas,
						portraitUrl: "/afaya-portrait.jpg",
						particleCount: pick(GPU_PARTICLES),
						onDeviceLost: onFallback,
					}),
					canvas: gpuCanvas,
				};
			} catch (gpuError) {
				note("hero: WebGPU unavailable, using the canvas 2D scene —", gpuError);
			}

			try {
				const { createCanvasRenderer } = await import("./canvas2d/renderer");
				return {
					renderer: await createCanvasRenderer({
						canvas: canvas2d,
						portraitUrl: "/afaya-portrait.jpg",
						particleCount: pick(CANVAS_PARTICLES),
					}),
					canvas: canvas2d,
				};
			} catch (canvasError) {
				note("hero: canvas 2D scene failed, using the static hero —", canvasError);
				return null;
			}
		};

		void (async () => {
			const built = await build();
			if (!built) {
				onFallback();
				return;
			}
			if (cancelled) {
				built.renderer.destroy();
				return;
			}

			renderer = built.renderer;
			onReady({ setProgress: renderer.setProgress, setPointer: renderer.setPointer });
			built.canvas.dataset.ready = "true";
			if (posterRef.current) posterRef.current.dataset.done = "true";

			// Only animate while the stage is on screen.
			observer = new IntersectionObserver(
				(entries) => {
					const visible = entries.some((entry) => entry.isIntersecting);
					if (visible && !document.hidden) renderer?.start();
					else renderer?.stop();
				},
				{ rootMargin: "10% 0px" },
			);
			observer.observe(built.canvas);
			document.addEventListener("visibilitychange", onVisibilityChange);
			renderer.start();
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
			{/* Placeholder while a renderer warms up, so the stage is never an empty box. */}
			<div className="hero-poster" ref={posterRef} aria-hidden="true">
				<Image src="/afaya-portrait.jpg" alt="" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
			</div>
			<canvas className="hero-canvas" ref={gpuCanvasRef} aria-hidden="true" />
			<canvas className="hero-canvas" ref={canvas2dRef} aria-hidden="true" />
		</>
	);
}
