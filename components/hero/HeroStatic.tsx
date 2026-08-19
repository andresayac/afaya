import Image from "next/image";
import type { HeroCopy } from "./types";

/**
 * Server-rendered hero. Stays as-is when WebGPU is missing or motion is reduced,
 * which also means the exported HTML always ships the real copy and the portrait.
 */
export function HeroStatic({ copy }: { copy: HeroCopy }) {
	return (
		<section className="core-hero hero-static" id="top" aria-labelledby="hero-title">
			<div className="hero-grid" aria-hidden="true" />
			<div className="hero-copy">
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
			</div>
			<figure className="hero-portrait">
				<div className="hero-portrait-frame">
					<Image priority src="/afaya-portrait.jpg" alt={copy.portraitAlt} fill sizes="(max-width: 900px) 88vw, 470px" />
				</div>
				<figcaption>
					<strong>{copy.profileNote}</strong>
					<small>{copy.profileRole}</small>
				</figcaption>
			</figure>
		</section>
	);
}
