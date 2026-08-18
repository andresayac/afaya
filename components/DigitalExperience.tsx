import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { projects, Project } from "../data/projects";
import { useScramble } from "../hooks/useScramble";
import { GitHub, LinkedIn, TwitterX } from "./images";
import { NotiAutoLogo } from "./icons/NotiAutoLogo";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const COPY = {
	es: {
		nav: { projects: "Proyectos", trajectory: "Trayectoria", capabilities: "Capacidades", contact: "Contacto" },
		headerStatus: "Sistema disponible",
		hero: {
			eyebrow: "SOFTWARE ENGINEER · PRODUCT BUILDER",
			line1: "Construyo sistemas",
			line2: "que mueven ideas",
			line3: "al mundo real.",
			body: "Productos digitales, automatizaciones e inteligencia artificial diseñados para resolver problemas reales y escalar con intención.",
			primary: "Explorar mi trabajo",
			secondary: "Iniciar proyecto",
			availability: "Disponible para proyectos selectos",
			location: "Bogotá · Colombia",
			core: "NÚCLEO DIGITAL",
			coreStatus: "ONLINE",
			portraitAlt: "Retrato de Andres Aya",
			scroll: "Desliza para explorar",
		},
		metrics: [
			{ value: "10+", label: "años creando" },
			{ value: "100+", label: "repositorios" },
			{ value: "300+", label: "stars en GitHub" },
			{ value: "12+", label: "productos y labs" },
		],
		projects: {
			kicker: "01 / MISIONES SELECCIONADAS",
			title: "Productos con una razón para existir.",
			body: "No son ejercicios visuales. Cada proyecto nace de una necesidad, conecta tecnología con personas y deja una base que puede seguir creciendo.",
			open: "Abrir proyecto",
			source: "Código",
			featured: "PROYECTO CLAVE",
			library: "Archivo de experimentos",
			libraryBody: "Bots, librerías, herramientas y productos que documentan años de curiosidad aplicada.",
			all: "Ver ecosistema completo",
		},
		journey: {
			kicker: "02 / TRAYECTORIA",
			title: "Una década siguiendo la curiosidad.",
			body: "Mi carrera no empezó con un cargo. Empezó preguntándome cómo funcionaban las cosas y construyendo una respuesta.",
			stages: [
				{ year: "2013", code: "ORIGIN", title: "La primera línea", text: "PHP, una computadora compartida y la web del colegio. Aprender a programar convirtió la curiosidad en una herramienta." },
				{ year: "2015", code: "SYSTEMS", title: "Servidores y Linux", text: "Monté mi primer VPS, experimenté con redes y entendí que el software también vive en la infraestructura." },
				{ year: "2017", code: "ENGINEERING", title: "Ingeniería con contexto", text: "La universidad y la docencia sumaron matemáticas, sistemas, robótica y algo esencial: aprender a explicar ideas complejas." },
				{ year: "2019", code: "PRODUCTION", title: "Construir para usuarios", text: "Laravel, React, Vue, Python, Node.js y sistemas reales. El código dejó de ser experimento para convertirse en producto." },
				{ year: "2022—HOY", code: "PRODUCT + AI", title: "Productos, bots e IA", text: "Whatsper, NotiAuto, open source y agentes inteligentes. Hoy conecto ingeniería, producto y automatización para crear soluciones útiles." },
			],
		},
		capabilities: {
			kicker: "03 / MAPA DE CAPACIDADES",
			title: "Tecnología conectada a resultados.",
			body: "No colecciono herramientas. Las combino según el problema, el usuario y la etapa del producto.",
			groups: [
				{ id: "product", index: "A", title: "Producto & Frontend", description: "Interfaces rápidas, claras y preparadas para evolucionar desde un prototipo hasta un producto real.", skills: ["React", "Next.js", "Vue", "TypeScript", "Design Systems", "UX Engineering"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "systems", index: "B", title: "Backend & Sistemas", description: "APIs, procesos asíncronos, datos e integraciones capaces de sostener experiencias confiables.", skills: ["Node.js", "Python", "PHP", "Laravel", "SQL", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "ai", index: "C", title: "IA & Automatización", description: "Agentes, chatbots y flujos inteligentes diseñados alrededor de tareas concretas, no de demos vacías.", skills: ["LLMs", "AI Agents", "TTS", "NLP", "Computer Vision", "WhatsApp"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
				{ id: "infra", index: "D", title: "Infraestructura", description: "Entornos reproducibles, despliegues y observabilidad para llevar una idea desde local hasta producción.", skills: ["Linux", "Docker", "Kubernetes", "GitHub Actions", "Cloud", "Monitoring"], evidence: ["SaaS", "Open Source", "Real-time systems"] },
			],
		},
		contact: {
			kicker: "04 / ABRIR CANAL",
			title: "¿Construimos algo que todavía no existe?",
			body: "Cuéntame el problema, la idea o el sistema que quieres llevar más lejos. Respondo personalmente.",
			status: "CANAL DISPONIBLE",
			response: "Respuesta estimada · 24–48 h",
			name: "Nombre",
			email: "Email",
			message: "¿Qué quieres construir?",
			placeholder: "Producto, automatización, IA, colaboración…",
			send: "Transmitir mensaje",
		},
		footer: { note: "Diseñado y construido por Andres Aya", back: "Volver al inicio" },
	},
	en: {
		nav: { projects: "Projects", trajectory: "Journey", capabilities: "Capabilities", contact: "Contact" },
		headerStatus: "System available",
		hero: {
			eyebrow: "SOFTWARE ENGINEER · PRODUCT BUILDER",
			line1: "I build systems",
			line2: "that move ideas",
			line3: "into the real world.",
			body: "Digital products, automations and artificial intelligence designed to solve real problems and scale with intention.",
			primary: "Explore my work",
			secondary: "Start a project",
			availability: "Available for selected projects",
			location: "Bogotá · Colombia",
			core: "DIGITAL CORE",
			coreStatus: "ONLINE",
			portraitAlt: "Portrait of Andres Aya",
			scroll: "Scroll to explore",
		},
		metrics: [
			{ value: "10+", label: "years building" },
			{ value: "100+", label: "repositories" },
			{ value: "300+", label: "GitHub stars" },
			{ value: "12+", label: "products & labs" },
		],
		projects: {
			kicker: "01 / SELECTED MISSIONS",
			title: "Products with a reason to exist.",
			body: "These are not visual exercises. Every project begins with a need, connects technology with people and leaves a foundation that can keep growing.",
			open: "Open project",
			source: "Source",
			featured: "KEY PROJECT",
			library: "Experiment archive",
			libraryBody: "Bots, libraries, tools and products documenting years of applied curiosity.",
			all: "View the full ecosystem",
		},
		journey: {
			kicker: "02 / JOURNEY",
			title: "A decade led by curiosity.",
			body: "My career did not begin with a job title. It began by asking how things worked and building an answer.",
			stages: [
				{ year: "2013", code: "ORIGIN", title: "The first line", text: "PHP, a shared computer and my school's website. Learning to code turned curiosity into a tool." },
				{ year: "2015", code: "SYSTEMS", title: "Servers and Linux", text: "I set up my first VPS, experimented with networks and learned that software also lives in infrastructure." },
				{ year: "2017", code: "ENGINEERING", title: "Engineering with context", text: "University and teaching added mathematics, systems, robotics and something essential: learning to explain complex ideas." },
				{ year: "2019", code: "PRODUCTION", title: "Building for users", text: "Laravel, React, Vue, Python, Node.js and real systems. Code stopped being an experiment and became a product." },
				{ year: "2022—NOW", code: "PRODUCT + AI", title: "Products, bots and AI", text: "Whatsper, NotiAuto, open source and intelligent agents. Today I connect engineering, product and automation to create useful solutions." },
			],
		},
		capabilities: {
			kicker: "03 / CAPABILITY MAP",
			title: "Technology connected to outcomes.",
			body: "I do not collect tools. I combine them according to the problem, the user and the stage of the product.",
			groups: [
				{ id: "product", index: "A", title: "Product & Frontend", description: "Fast, clear interfaces prepared to evolve from prototype to real product.", skills: ["React", "Next.js", "Vue", "TypeScript", "Design Systems", "UX Engineering"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "systems", index: "B", title: "Backend & Systems", description: "APIs, asynchronous processes, data and integrations that sustain reliable experiences.", skills: ["Node.js", "Python", "PHP", "Laravel", "SQL", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "ai", index: "C", title: "AI & Automation", description: "Agents, chatbots and intelligent flows designed around concrete tasks, not empty demos.", skills: ["LLMs", "AI Agents", "TTS", "NLP", "Computer Vision", "WhatsApp"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
				{ id: "infra", index: "D", title: "Infrastructure", description: "Reproducible environments, deployments and observability to move an idea from local to production.", skills: ["Linux", "Docker", "Kubernetes", "GitHub Actions", "Cloud", "Monitoring"], evidence: ["SaaS", "Open Source", "Real-time systems"] },
			],
		},
		contact: {
			kicker: "04 / OPEN CHANNEL",
			title: "Shall we build something that does not exist yet?",
			body: "Tell me about the problem, the idea or the system you want to take further. I reply personally.",
			status: "CHANNEL AVAILABLE",
			response: "Estimated reply · 24–48 h",
			name: "Name",
			email: "Email",
			message: "What do you want to build?",
			placeholder: "Product, automation, AI, collaboration…",
			send: "Transmit message",
		},
		footer: { note: "Designed and built by Andres Aya", back: "Back to top" },
	},
} as const;

function useInterfaceEffects(sectionIds: string[]) {
	const [booting, setBooting] = useState(true);
	const [activeSection, setActiveSection] = useState("");
	const cursorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const visited = sessionStorage.getItem("afaya-digital-core");
		if (reduced || visited) {
			setBooting(false);
			return;
		}

		const timer = window.setTimeout(() => {
			setBooting(false);
			sessionStorage.setItem("afaya-digital-core", "ready");
		}, 1250);
		return () => window.clearTimeout(timer);
	}, []);

	useEffect(() => {
		let frame = 0;
		const move = (event: PointerEvent) => {
			window.cancelAnimationFrame(frame);
			frame = window.requestAnimationFrame(() => {
				if (cursorRef.current) {
					cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
				}
			});
		};
		window.addEventListener("pointermove", move, { passive: true });
		return () => {
			window.cancelAnimationFrame(frame);
			window.removeEventListener("pointermove", move);
		};
	}, []);

	useEffect(() => {
		const updateProgress = () => {
			const range = document.documentElement.scrollHeight - window.innerHeight;
			const progress = range > 0 ? window.scrollY / range : 0;
			document.documentElement.style.setProperty("--page-progress", `${progress}`);
		};
		window.addEventListener("scroll", updateProgress, { passive: true });
		updateProgress();
		return () => window.removeEventListener("scroll", updateProgress);
	}, []);

	useEffect(() => {
		const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
				if (visible) setActiveSection(visible.target.id);
			},
			{ rootMargin: "-30% 0px -55%", threshold: [0, 0.25, 0.6] }
		);
		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, [sectionIds]);

	return { booting, activeSection, cursorRef };
}

function ArrowIcon() {
	return <span aria-hidden="true">↗</span>;
}

function Header({ activeSection }: { activeSection: string }) {
	const { language, setLanguage } = useLanguage();
	const { actualTheme, setTheme } = useTheme();
	const copy = COPY[language];
	const links = [
		{ id: "projects", label: copy.nav.projects },
		{ id: "trajectory", label: copy.nav.trajectory },
		{ id: "capabilities", label: copy.nav.capabilities },
		{ id: "contact", label: copy.nav.contact },
	];

	return (
		<header className="core-header">
			<a className="core-logo" href="#top" aria-label="Andres Aya — inicio">
				<span className="logo-mark">AA</span>
				<span className="logo-system"><i /> {copy.headerStatus}</span>
			</a>
			<nav className="desktop-nav" aria-label="Principal">
				{links.map((link) => (
					<a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? "active" : ""}>
						{link.label}
					</a>
				))}
			</nav>
			<nav className="mobile-dock" aria-label={language === "es" ? "Navegación móvil" : "Mobile navigation"}>
				{links.map((link, index) => (
					<a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? "active" : ""}>
						<span>0{index + 1}</span>{link.label}
					</a>
				))}
			</nav>
			<div className="interface-controls">
				<button type="button" onClick={() => setLanguage(language === "es" ? "en" : "es")} aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}>
					{language === "es" ? "EN" : "ES"}
				</button>
				<button type="button" onClick={() => setTheme(actualTheme === "dark" ? "light" : "dark")} aria-label={language === "es" ? "Cambiar tema" : "Toggle theme"}>
					<span aria-hidden="true">{actualTheme === "dark" ? "☼" : "◐"}</span>
				</button>
			</div>
			<div className="page-progress" aria-hidden="true"><span /></div>
		</header>
	);
}

function Hero() {
	const { language } = useLanguage();
	const copy = COPY[language];
	const decodedName = useScramble("ANDRES AYA", 950);

	return (
		<section className="core-hero" id="top">
			<div className="hero-grid" aria-hidden="true" />
			<div className="hero-copy">
				<p className="system-kicker"><span>00</span>{copy.hero.eyebrow}</p>
				<h1 aria-label="Andres Aya">{decodedName}</h1>
				<h2>
					<span>{copy.hero.line1}</span>
					<span>{copy.hero.line2}</span>
					<span className="gradient-line">{copy.hero.line3}</span>
				</h2>
				<p className="hero-body">{copy.hero.body}</p>
				<div className="hero-actions">
					<a className="core-button primary" href="#projects">{copy.hero.primary}<ArrowIcon /></a>
					<a className="core-button secondary" href="#contact">{copy.hero.secondary}</a>
				</div>
				<div className="hero-meta">
					<span className="availability"><i />{copy.hero.availability}</span>
					<span>{copy.hero.location}</span>
				</div>
			</div>

			<div className="identity-module">
				<div className="module-topline">
					<span>AFAYA_ID / 001</span>
					<span className="online">● {copy.hero.coreStatus}</span>
				</div>
				<div className="portrait-window">
					<Image priority src="/afaya.jpg" alt={copy.hero.portraitAlt} fill sizes="(max-width: 800px) 58vw, 270px" />
					<div className="portrait-scan" />
					<span className="portrait-cross cross-a">+</span>
					<span className="portrait-cross cross-b">+</span>
				</div>
				<div className="module-data">
					<span>{copy.hero.core}</span>
					<strong>SOFTWARE / PRODUCT / AI</strong>
					<div className="signal-bars" aria-hidden="true">{[1,2,3,4,5,6].map((bar) => <i key={bar} />)}</div>
				</div>
			</div>

			<div className="scroll-instruction" aria-hidden="true"><span>{copy.hero.scroll}</span><i /></div>
		</section>
	);
}

function Metrics() {
	const { language } = useLanguage();
	return (
		<div className="core-metrics" aria-label={language === "es" ? "Métricas profesionales" : "Professional metrics"}>
			{COPY[language].metrics.map((metric, index) => (
				<div className="metric" key={metric.label}>
					<span className="metric-index">0{index + 1}</span>
					<strong>{metric.value}</strong>
					<span>{metric.label}</span>
				</div>
			))}
		</div>
	);
}

function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body: string }) {
	return (
		<header className="section-intro">
			<p className="system-kicker">{kicker}</p>
			<div className="section-title-row">
				<h2>{title}</h2>
				<p>{body}</p>
			</div>
		</header>
	);
}

function ProjectVisual({ project }: { project: Project }) {
	const { language } = useLanguage();
	if (project.logo === "notiauto") {
		return (
			<div className="visual-logo">
				<NotiAutoLogo className="notiauto-logo" />
				<span>MONITORING / AUTOMATION</span>
			</div>
		);
	}
	if (project.image) {
		return <Image src={project.image} alt={language === "es" ? `Vista de ${project.name}` : `${project.name} preview`} fill sizes="(max-width: 900px) 100vw, 56vw" />;
	}
	return <div className="visual-code"><span>{project.name.slice(0, 2).toUpperCase()}</span></div>;
}

function ProjectsSection() {
	const { language } = useLanguage();
	const copy = COPY[language].projects;
	const featuredIds = ["whatsper", "notiauto", "edge-tts"];
	const featured = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean) as Project[];
	const archive = projects.filter((project) => !featuredIds.includes(project.id));

	return (
		<section className="core-section projects-section" id="projects">
			<SectionHeading kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="mission-list">
				{featured.map((project, index) => (
					<article className="mission-card" key={project.id} style={{ "--mission-accent": project.accent } as React.CSSProperties}>
						<div className="mission-visual">
							<ProjectVisual project={project} />
							<div className="visual-chrome"><span>MISSION_0{index + 1}</span><span>LIVE SYSTEM</span></div>
						</div>
						<div className="mission-content">
							<div className="mission-label"><span>0{index + 1}</span>{copy.featured}</div>
							<h3>{project.name}</h3>
							<p>{project.description[language]}</p>
							<div className="mission-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
							{(project.stars || project.forks) && (
								<div className="mission-proof">
									{project.stars ? <span>★ {project.stars} stars</span> : null}
									{project.forks ? <span>⑂ {project.forks} forks</span> : null}
								</div>
							)}
							<div className="mission-actions">
								<a href={project.href} target="_blank" rel="noreferrer">{copy.open}<ArrowIcon /></a>
								{project.repo && project.repo !== project.href ? <a className="muted" href={project.repo} target="_blank" rel="noreferrer">{copy.source}</a> : null}
							</div>
						</div>
					</article>
				))}
			</div>

			<div className="archive-header">
				<div><p className="system-kicker">LAB / 09</p><h3>{copy.library}</h3></div>
				<p>{copy.libraryBody}</p>
			</div>
			<div className="project-archive">
				{archive.map((project, index) => (
					<a key={project.id} href={project.href} target="_blank" rel="noreferrer" className="archive-item">
						<span className="archive-number">{String(index + 1).padStart(2, "0")}</span>
						<div><strong>{project.name}</strong><span>{project.tags.slice(0, 3).join(" · ")}</span></div>
						<ArrowIcon />
					</a>
				))}
			</div>
			<a className="ecosystem-link" href="https://github.com/andresayac?tab=repositories" target="_blank" rel="noreferrer"><GitHub />{copy.all}<ArrowIcon /></a>
		</section>
	);
}

function JourneySection() {
	const { language } = useLanguage();
	const copy = COPY[language].journey;
	const [active, setActive] = useState(copy.stages.length - 1);
	const current = copy.stages[active];

	useEffect(() => setActive(copy.stages.length - 1), [language, copy.stages.length]);

	return (
		<section className="core-section journey-section" id="trajectory">
			<SectionHeading kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="journey-console">
				<div className="journey-rail" role="tablist" aria-label={language === "es" ? "Etapas de la trayectoria" : "Career stages"}>
					{copy.stages.map((stage, index) => (
						<button key={stage.year} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={active === index ? "active" : ""}>
							<span className="rail-node" /><span className="rail-year">{stage.year}</span><span className="rail-title">{stage.title}</span>
						</button>
					))}
				</div>
				<div className="journey-display" role="tabpanel" aria-live="polite">
					<div className="display-grid" aria-hidden="true" />
					<div className="display-top"><span>MEMORY_LOG / {String(active + 1).padStart(2, "0")}</span><span>VERIFIED</span></div>
					<strong className="display-year">{current.year}</strong>
					<p className="display-code">{current.code}</p>
					<h3>{current.title}</h3>
					<p className="display-copy">{current.text}</p>
					<div className="display-coordinates" aria-hidden="true"><span>4.7110° N</span><span>74.0721° W</span><span>CO / BOG</span></div>
				</div>
			</div>
		</section>
	);
}

function CapabilitiesSection() {
	const { language } = useLanguage();
	const copy = COPY[language].capabilities;
	const [active, setActive] = useState(0);
	const selected = copy.groups[active];

	useEffect(() => setActive(0), [language]);

	return (
		<section className="core-section capabilities-section" id="capabilities">
			<SectionHeading kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="capability-interface">
				<div className="capability-map" role="tablist" aria-label={language === "es" ? "Áreas de capacidad" : "Capability areas"}>
					<div className="map-orbit orbit-one" aria-hidden="true" /><div className="map-orbit orbit-two" aria-hidden="true" />
					<div className="map-core" aria-hidden="true"><span>AA</span><i /></div>
					{copy.groups.map((group, index) => (
						<button key={group.id} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`map-node node-${index + 1} ${active === index ? "active" : ""}`}>
							<span>{group.index}</span>{group.title}
						</button>
					))}
				</div>
				<div className="capability-panel" role="tabpanel" aria-live="polite">
					<div className="panel-number">/ {selected.index}</div>
					<p className="system-kicker">ACTIVE MODULE</p>
					<h3>{selected.title}</h3>
					<p className="panel-description">{selected.description}</p>
					<div className="skill-matrix">{selected.skills.map((skill, index) => <span key={skill}><i>{String(index + 1).padStart(2, "0")}</i>{skill}</span>)}</div>
					<div className="evidence"><span>{language === "es" ? "EVIDENCIA" : "EVIDENCE"}</span>{selected.evidence.map((item) => <strong key={item}>{item}</strong>)}</div>
				</div>
			</div>
		</section>
	);
}

function ContactSection() {
	const { language } = useLanguage();
	const copy = COPY[language].contact;
	return (
		<section className="core-section contact-section" id="contact">
			<div className="contact-shell">
				<div className="contact-copy">
					<p className="system-kicker">{copy.kicker}</p>
					<div className="channel-status"><i />{copy.status}</div>
					<h2>{copy.title}</h2>
					<p>{copy.body}</p>
					<span className="response-time">{copy.response}</span>
				</div>
				<form action="https://api.web3forms.com/submit" method="POST" className="core-form">
					<input type="hidden" name="access_key" value="8f318ca1-3e10-4ac9-8086-b0d9366e272b" />
					<input type="hidden" name="subject" value="Nuevo contacto desde afaya.com.co" />
					<label htmlFor="contact-name"><span>01</span>{copy.name}<input id="contact-name" name="from_name" type="text" autoComplete="name" required /></label>
					<label htmlFor="contact-email"><span>02</span>{copy.email}<input id="contact-email" name="email" type="email" autoComplete="email" required /></label>
					<label className="full" htmlFor="contact-message"><span>03</span>{copy.message}<textarea id="contact-message" name="message" placeholder={copy.placeholder} rows={4} required /></label>
					<input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" />
					<button className="core-button primary" type="submit">{copy.send}<ArrowIcon /></button>
				</form>
			</div>
		</section>
	);
}

function Footer() {
	const { language } = useLanguage();
	const copy = COPY[language].footer;
	return (
		<footer className="core-footer">
			<div className="footer-signature"><span>AA</span><div><strong>ANDRES AYA</strong><small>{copy.note}</small></div></div>
			<div className="footer-socials">
				<a href="https://github.com/andresayac/" target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
				<a href="https://www.linkedin.com/in/andres-aya/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
				<a href="https://twitter.com/andresayaa" target="_blank" rel="noreferrer" aria-label="X"><TwitterX /></a>
			</div>
			<a className="back-top" href="#top">{copy.back}<span>↑</span></a>
			<p>© {new Date().getFullYear()} · AFAYA SYSTEMS</p>
		</footer>
	);
}

export function DigitalExperience() {
	const { language } = useLanguage();
	const sectionIds = useMemo(() => ["projects", "trajectory", "capabilities", "contact"], []);
	const { booting, activeSection, cursorRef } = useInterfaceEffects(sectionIds);

	useEffect(() => {
		document.documentElement.lang = language;
	}, [language]);

	return (
		<>
			<div className={`boot-sequence ${booting ? "active" : "complete"}`} aria-hidden="true">
				<div className="boot-mark">AA</div>
				<p>AFAYA DIGITAL CORE</p>
				<div className="boot-line"><span /></div>
			</div>
			<div ref={cursorRef} className="cursor-aura" aria-hidden="true" />
			<div className="ambient-noise" aria-hidden="true" />
			<Scene3D />
			<Header activeSection={activeSection} />
			<main className="digital-core">
				<Hero />
				<Metrics />
				<ProjectsSection />
				<JourneySection />
				<CapabilitiesSection />
				<ContactSection />
			</main>
			<Footer />
		</>
	);
}
