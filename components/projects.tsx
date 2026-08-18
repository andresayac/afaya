import { useRef } from "react";
import Image from "next/image";
import { projects, Project } from "../data/projects";
import { useLanguage } from "../contexts/LanguageContext";
import { useReveal } from "../hooks/useReveal";
import { NotiAutoLogo } from "./icons/NotiAutoLogo";
import { GitHub } from "./images";

const StarIcon = () => (
	<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
		<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
	</svg>
);

const ForkIcon = () => (
	<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
		<path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
	</svg>
);

const ExternalIcon = () => (
	<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
		<polyline points="15 3 21 3 21 9" />
		<line x1="10" y1="14" x2="21" y2="3" />
	</svg>
);

export function ProjectCard({ project, index }: { project: Project; index: number }) {
	const { language } = useLanguage();
	const { ref, visible } = useReveal<HTMLAnchorElement>(0.1);
	const cardRef = useRef<HTMLAnchorElement>(null);

	const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
		const card = cardRef.current;
		if (!card) return;
		const rect = card.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const centerX = rect.width / 2;
		const centerY = rect.height / 2;
		const rotateX = ((y - centerY) / centerY) * -6;
		const rotateY = ((x - centerX) / centerX) * 6;
		card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
		card.style.setProperty("--glow-x", `${x}px`);
		card.style.setProperty("--glow-y", `${y}px`);
	};

	const handleMouseLeave = () => {
		const card = cardRef.current;
		if (!card) return;
		card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
	};

	const setRefs = (el: HTMLAnchorElement | null) => {
		(cardRef as React.MutableRefObject<HTMLAnchorElement | null>).current = el;
		(ref as React.MutableRefObject<HTMLAnchorElement | null>).current = el;
	};

	const description = project.description[language];

	return (
		<a
			ref={setRefs}
			href={project.href}
			target="_blank"
			rel="noreferrer"
			className={`project-card reveal ${visible ? "visible" : ""} ${project.featured ? "featured" : ""}`}
			style={{
				["--accent" as string]: project.accent,
				transitionDelay: `${(index % 3) * 90}ms`,
			}}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
		>
			<div className="glow" />
			<div className="card-media">
				{project.logo === "notiauto" ? (
					<div className="logo-wrap">
						<NotiAutoLogo className="notiauto-logo" />
					</div>
				) : project.image ? (
					<Image src={project.image} alt={project.name} fill sizes="(max-width: 800px) 100vw, 500px" />
				) : (
					<div className="placeholder" style={{ background: project.accent }}>
						<span>{project.name.charAt(0)}</span>
					</div>
				)}
			</div>
			<div className="card-body">
				<div className="card-head">
					<h3>{project.name}</h3>
					<div className="card-stats">
						{project.stars !== undefined && (
							<span className="stat">
								<StarIcon /> {project.stars}
							</span>
						)}
						{project.forks !== undefined && (
							<span className="stat">
								<ForkIcon /> {project.forks}
							</span>
						)}
					</div>
				</div>
				<p>{description}</p>
				<div className="tags">
					{project.tags.map((tag) => (
						<span key={tag} className="tag">
							{tag}
						</span>
					))}
				</div>
				<div className="card-links">
					<span className="link-cta">
						<ExternalIcon /> {project.repo ? "GitHub" : "Live"}
					</span>
					{project.repo && project.href !== project.repo && (
						<span className="link-cta secondary">
							<GitHub /> Repo
						</span>
					)}
				</div>
			</div>
		</a>
	);
}

export function Projects() {
	const { t } = useLanguage();
	const { ref, visible } = useReveal<HTMLDivElement>(0.05);

	return (
		<section className="projects" id="projects">
			<div ref={ref} className={`section-heading reveal ${visible ? "visible" : ""}`}>
				<span className="section-kicker">{t("projects.kicker")}</span>
				<h2>{t("projects.title")}</h2>
				<p className="section-subtitle">{t("projects.subtitle")}</p>
			</div>

			<div className="list">
				{projects.map((project, i) => (
					<ProjectCard key={project.id} project={project} index={i} />
				))}
			</div>

			<div className="more-projects">
				<a href="https://github.com/andresayac?tab=repositories" target="_blank" rel="noreferrer" className="more-link">
					<GitHub />
					{t("projects.viewAll")}
				</a>
			</div>
		</section>
	);
}
