import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HeroScene } from "./HeroScene";
import { HeroStatic } from "./HeroStatic";
import type { HeroControls, HeroCopy } from "./types";

function ramp(value: number, from: number, to: number) {
	return Math.min(1, Math.max(0, (value - from) / (to - from)));
}

/** The scene needs a GPU and a visitor who has not asked for less motion. */
const subscribeToSupport = () => () => {};
const readSupport = () =>
	"gpu" in navigator && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const readServerSupport = () => false;

/**
 * Sticky three-screen stage. Scroll drives one number (0..1) that both the WebGPU
 * scene and the copy read, so the visual and the text always tell the same phase.
 */
export function HeroStage({ copy }: { copy: HeroCopy }) {
	const supported = useSyncExternalStore(subscribeToSupport, readSupport, readServerSupport);
	const [failed, setFailed] = useState(false);
	const controls = useRef<HeroControls | null>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const stickyRef = useRef<HTMLDivElement>(null);
	const enabled = supported && !failed;

	const disable = useCallback(() => setFailed(true), []);
	const handleSceneReady = useCallback((scene: HeroControls | null) => {
		controls.current = scene;
	}, []);

	// The stage is 380vh tall but the server sends a one-screen hero, so a restored scroll
	// position would drop the visitor into the middle of the animation on reload.
	useEffect(() => {
		if (!enabled || window.location.hash) return;
		if ("scrollRestoration" in history) history.scrollRestoration = "manual";
		window.scrollTo(0, 0);
		return () => {
			// Other pages keep the browser's own restore behaviour.
			if ("scrollRestoration" in history) history.scrollRestoration = "auto";
		};
	}, [enabled]);

	useEffect(() => {
		if (!enabled) return;
		const stage = stageRef.current;
		const sticky = stickyRef.current;
		if (!stage || !sticky) return;

		let frame = 0;
		const update = () => {
			frame = 0;
			const rect = stage.getBoundingClientRect();
			const travel = Math.max(1, rect.height - window.innerHeight);
			const progress = Math.min(1, Math.max(0, -rect.top / travel));
			controls.current?.setProgress(progress);

			const intro = 1 - ramp(progress, 0.16, 0.38);
			const outro = ramp(progress, 0.76, 0.95);
			sticky.style.setProperty("--hero-progress", progress.toFixed(4));
			sticky.style.setProperty("--hero-intro", intro.toFixed(4));
			sticky.style.setProperty("--hero-intro-shift", `${((1 - intro) * -48).toFixed(1)}px`);
			sticky.style.setProperty("--hero-outro", outro.toFixed(4));
			sticky.style.setProperty("--hero-outro-shift", `${((1 - outro) * 32).toFixed(1)}px`);
			sticky.style.setProperty("--hero-hint", (1 - ramp(progress, 0, 0.1)).toFixed(4));
			sticky.dataset.phase = progress < 0.38 ? "intro" : progress < 0.76 ? "mid" : "outro";
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [enabled]);

	useEffect(() => {
		if (!enabled) return;
		const sticky = stickyRef.current;
		if (!sticky) return;
		const onPointerMove = (event: PointerEvent) => {
			const rect = sticky.getBoundingClientRect();
			controls.current?.setPointer(
				((event.clientX - rect.left) / rect.width) * 2 - 1,
				((event.clientY - rect.top) / rect.height) * 2 - 1,
			);
		};
		const onPointerLeave = () => controls.current?.setPointer(0, 0);
		sticky.addEventListener("pointermove", onPointerMove);
		sticky.addEventListener("pointerleave", onPointerLeave);
		return () => {
			sticky.removeEventListener("pointermove", onPointerMove);
			sticky.removeEventListener("pointerleave", onPointerLeave);
		};
	}, [enabled]);

	if (!enabled) return <HeroStatic copy={copy} />;

	return (
		<div className="hero-stage" ref={stageRef} id="top">
			<div className="hero-stage-sticky" ref={stickyRef}>
				<HeroScene onReady={handleSceneReady} onFallback={disable} />

				<section className="hero-stage-intro" aria-labelledby="hero-title">
					<p className="system-kicker"><span>00</span>{copy.eyebrow}</p>
					<h1 id="hero-title">
						<span>{copy.line1}</span>
						<span className="gradient-line">{copy.line2}</span>
						<span>{copy.line3}</span>
					</h1>
					<p className="hero-body">{copy.body}</p>
					<div className="hero-actions">
						<a className="core-button primary" href="#trajectory">{copy.primary}<span aria-hidden="true">↗</span></a>
						<a className="core-button secondary" href="#capabilities">{copy.secondary}</a>
					</div>
					<div className="hero-meta">
						<span className="availability"><i />{copy.availability}</span>
						<span>{copy.location}</span>
					</div>
				</section>

				<section className="hero-stage-outro" aria-labelledby="hero-assembled-title">
					<p className="system-kicker">{copy.stage.assembledKicker}</p>
					<h2 id="hero-assembled-title">{copy.stage.assembledTitle}</h2>
					<p>{copy.stage.assembledBody}</p>
					<ul className="hero-stage-layers">
						{copy.stage.layers.map((layer, index) => (
							<li key={layer} data-layer={index}>
								<i aria-hidden="true" />
								<span>{String(copy.stage.layers.length - index).padStart(2, "0")}</span>
								{layer}
							</li>
						))}
					</ul>
				</section>

				<p className="hero-scroll-hint" aria-hidden="true">{copy.stage.scrollHint}</p>
			</div>
		</div>
	);
}
