import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useScramble } from "../hooks/useScramble";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

function RepeatFirstElement(
	props: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		children: React.ReactNode[];
	}
) {
	return (
		<div {...props}>
			{props.children}
			{props.children[0]}
		</div>
	);
}

/**
 * Magnetic buttons: CTAs subtly follow the cursor while hovered.
 */
function useMagnetic() {
	useEffect(() => {
		const buttons = Array.from(document.querySelectorAll<HTMLElement>(".magnetic"));
		const cleanups: (() => void)[] = [];

		for (const btn of buttons) {
			const onMove = (e: MouseEvent) => {
				const rect = btn.getBoundingClientRect();
				const x = e.clientX - rect.left - rect.width / 2;
				const y = e.clientY - rect.top - rect.height / 2;
				btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
			};
			const onLeave = () => {
				btn.style.transform = "translate(0, 0)";
			};

			btn.addEventListener("mousemove", onMove);
			btn.addEventListener("mouseleave", onLeave);
			cleanups.push(() => {
				btn.removeEventListener("mousemove", onMove);
				btn.removeEventListener("mouseleave", onLeave);
			});
		}

		return () => cleanups.forEach((fn) => fn());
	}, []);
}

export function Hero(props: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
	const { t } = useLanguage();
	const name = useScramble("Andres Aya");
	const frameRef = useRef<HTMLDivElement>(null);
	useMagnetic();

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const frame = frameRef.current;
		if (!frame) return;
		const rect = frame.getBoundingClientRect();
		const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
		const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
		frame.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
	};

	const handleMouseLeave = () => {
		const frame = frameRef.current;
		if (!frame) return;
		frame.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
	};

	return (
		<section {...props} className="hero">
			<Scene3D />
			<div className="hero-overlay" />
			<div className="navigation">
				<a className="hover-animation" href="#projects">
					{t('nav.projects')}
				</a>
				<a className="hover-animation" href="#about">
					{t('nav.about')}
				</a>	
				<a className="hover-animation" href="#skills">
					{t('nav.skills')}
				</a>				
			</div>
			<div className="grid">
				<div className="title">
					<div className="status-badge">
						<span className="pulse" />
						{t('hero.available')}
					</div>
					<h1 aria-label="Andres Aya">{name}</h1>
					<div className="subtitle">
						<RepeatFirstElement className="wrapper">
							<h2
								style={{
									backgroundImage: "linear-gradient(90deg, #00a3ff, #00DFD8)",
								}}
							>
								{t('hero.developer')}
							</h2>
							<h2
								style={{
									backgroundImage: "linear-gradient(90deg, #7928CA, #ff2e88)",
								}}
							>
								{t('hero.engineer')}
							</h2>
							<h2
								style={{
									backgroundImage: "linear-gradient(90deg, #FF4D4D, #F9CB28)",
								}}
							>
								{t('hero.founder')}
							</h2>
						</RepeatFirstElement>
					</div>
					<p className="hero-tagline">{t('hero.tagline')}</p>
					<div className="hero-ctas">
						<a href="#projects" className="cta primary magnetic">{t('hero.viewWork')}</a>
						<a href="#contact" className="cta ghost magnetic">{t('hero.contactMe')}</a>
					</div>
				</div>
				<div className="avatar-wrap" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
					<div className="avatar-frame" ref={frameRef}>
						<div className="avatar-border" />
						<Image priority width={420} height={420} src="/afaya.jpg" alt="Andres Aya" />
						<span className="float-chip chip-1">{t('hero.chip1')}</span>
						<span className="float-chip chip-2">{t('hero.chip2')}</span>
						<span className="float-chip chip-3">{t('hero.chip3')}</span>
					</div>
				</div>
			</div>
			<div className="scroll-hint" aria-hidden="true">
				<span className="mouse" />
			</div>
		</section>
	);
}
