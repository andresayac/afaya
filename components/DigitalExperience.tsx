import Image from "next/image";
import React, { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { Project, projects } from "../data/projects";
import { JOURNEY_COPY } from "../data/journey";
import { GitHub, LinkedIn, TwitterX } from "./images";
import { ProjectMark } from "./ProjectMark";
import { TextWithLinks } from "./TextWithLinks";

const COPY = {
	es: {
		nav: { projects: "Sistemas", trajectory: "Historia", capabilities: "Evidencia", contact: "Contacto" },
		headerStatus: "Disponible para proyectos selectos",
		headerCta: "Hablemos",
		hero: {
			eyebrow: "ANDRES AYA · SOFTWARE ENGINEER · BOGOTÁ",
			line1: "Construyo productos que",
			line2: "conversan, notifican",
			line3: "y automatizan.",
			body: "Diseño y desarrollo plataformas completas —de WhatsApp a voz e inteligencia artificial— y las llevo desde una necesidad real hasta producción.",
			primary: "Ver 3 sistemas reales",
			secondary: "Conocer mi historia",
			availability: "Disponible para nuevos retos",
			location: "Bogotá · Colombia",
			portraitAlt: "Retrato de Andres Aya",
			mapLabel: "MAPA DE SISTEMAS / EN VIVO",
			mapStatus: "3 SISTEMAS CONECTADOS",
			signal: "SEÑAL",
			result: "RESULTADO",
		},
		metrics: [
			{ value: "2013", label: "primer commit", detail: "Una trayectoria continua construyendo y aprendiendo." },
			{ value: "03", label: "sistemas insignia", detail: "Mensajería, monitoreo y voz convertidos en producto." },
			{ value: "13", label: "hitos documentados", detail: "La historia completa, con decisiones y contexto." },
			{ value: "04", label: "capas conectadas", detail: "Producto, frontend, backend e inteligencia artificial." },
		],
		projects: {
			kicker: "01 / SISTEMAS EN PRODUCCIÓN",
			title: "Tres señales. Tres productos. Resultados reales.",
			body: "Cada sistema parte de una entrada concreta, toma decisiones y entrega un resultado útil. Esa relación entre problema y producto define mi trabajo.",
			open: "Abrir producto",
			source: "Ver código",
			caseStudy: "Explorar caso",
			challenge: "Problema",
			contribution: "Construcción",
			proof: "Evidencia",
			featured: "SISTEMA DESTACADO",
			library: "Laboratorio abierto",
			libraryBody: "Experimentos, librerías y productos que muestran cómo pienso, pruebo y convierto curiosidad en software.",
			all: "Explorar todos los repositorios",
		},
		journey: {
			kicker: "02 / CODE HISTORY",
			title: "Cinco versiones de una carrera que sigue desplegándose.",
			body: "Trece hitos agrupados por etapas. No es una lista de fechas: es la evolución de una forma de resolver problemas.",
			previous: "Anterior",
			next: "Siguiente",
			commit: "commit activo",
		},
		capabilities: {
			kicker: "03 / EVIDENCIA TÉCNICA",
			title: "Las tecnologías importan cuando sostienen una decisión.",
			body: "En lugar de una nube de logos, esta matriz conecta cada capacidad con sistemas donde realmente fue aplicada.",
			matrix: "Matriz proyecto × capacidad",
			active: "CAPACIDAD ACTIVA",
			groups: [
				{ id: "frontend", index: "A", title: "Frontend", description: "Interfaces rápidas, claras y preparadas para evolucionar desde un prototipo hasta un producto real.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Next.js", "Mapbox"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "backend", index: "B", title: "Backend", description: "APIs, datos y procesos asíncronos capaces de sostener experiencias confiables y automatizaciones útiles.", skills: ["TypeScript", "Python", "PHP", "Node.js", "Laravel", "MySQL", "MongoDB", "REST", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "devops", index: "C", title: "Sistemas", description: "Infraestructura, despliegues e integraciones para llevar una idea desde el entorno local hasta producción.", skills: ["Linux", "Docker", "GitHub Actions", "Cloudflare", "Vercel", "Netlify", "Observabilidad"], evidence: ["Whatsper", "NotiAuto", "Open Source"] },
				{ id: "ai", index: "D", title: "Inteligencia Artificial", description: "Modelos, agentes, voz y automatizaciones desarrollados alrededor de tareas concretas, no de demostraciones vacías.", skills: ["OpenAI", "Hugging Face", "Llama", "TensorFlow", "PyTorch", "TTS", "NLP"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
			],
		},
		contact: {
			kicker: "04 / CONTACTO",
			title: "¿Qué señal quieres convertir en producto?",
			body: "Cuéntame el problema, el proceso repetitivo o la idea que quieres llevar más lejos. Respondo personalmente.",
			status: "CANAL ABIERTO",
			response: "Respuesta estimada · 24–48 h",
			name: "Nombre",
			email: "Email",
			message: "Contexto del proyecto",
			placeholder: "Qué ocurre hoy, qué debería cambiar y para quién…",
			send: "Enviar contexto",
			sending: "Enviando…",
			success: "Mensaje recibido. Gracias por compartir el contexto; te responderé personalmente.",
			error: "No se pudo enviar ahora. Puedes escribirme por LinkedIn y continuamos allí.",
			privacy: "Usaré tus datos únicamente para responder a este mensaje.",
			linkedin: "Conversar por LinkedIn",
		},
		footer: { note: "Diseñado y construido por Andres Aya", back: "Volver al inicio" },
	},
	en: {
		nav: { projects: "Systems", trajectory: "History", capabilities: "Evidence", contact: "Contact" },
		headerStatus: "Available for selected projects",
		headerCta: "Let's talk",
		hero: {
			eyebrow: "ANDRES AYA · SOFTWARE ENGINEER · BOGOTÁ",
			line1: "I build products that",
			line2: "converse, notify",
			line3: "and automate.",
			body: "I design and develop complete platforms—from WhatsApp to voice and artificial intelligence—and take them from a real need into production.",
			primary: "See 3 real systems",
			secondary: "Read my story",
			availability: "Available for new challenges",
			location: "Bogotá · Colombia",
			portraitAlt: "Portrait of Andres Aya",
			mapLabel: "SYSTEM MAP / LIVE",
			mapStatus: "3 CONNECTED SYSTEMS",
			signal: "SIGNAL",
			result: "OUTCOME",
		},
		metrics: [
			{ value: "2013", label: "first commit", detail: "A continuous path of building and learning." },
			{ value: "03", label: "flagship systems", detail: "Messaging, monitoring and voice turned into products." },
			{ value: "13", label: "documented milestones", detail: "The complete story, with decisions and context." },
			{ value: "04", label: "connected layers", detail: "Product, frontend, backend and artificial intelligence." },
		],
		projects: {
			kicker: "01 / PRODUCTION SYSTEMS",
			title: "Three signals. Three products. Real outcomes.",
			body: "Each system starts with a concrete input, makes decisions and delivers a useful outcome. That relationship between problem and product defines my work.",
			open: "Open product",
			source: "View source",
			caseStudy: "Explore case",
			challenge: "Problem",
			contribution: "Build",
			proof: "Evidence",
			featured: "FEATURED SYSTEM",
			library: "Open laboratory",
			libraryBody: "Experiments, libraries and products that show how I think, test and turn curiosity into software.",
			all: "Explore all repositories",
		},
		journey: {
			kicker: "02 / CODE HISTORY",
			title: "Five versions of a career that keeps shipping.",
			body: "Thirteen milestones grouped into stages. This is not a list of dates; it is the evolution of a way to solve problems.",
			previous: "Previous",
			next: "Next",
			commit: "active commit",
		},
		capabilities: {
			kicker: "03 / TECHNICAL EVIDENCE",
			title: "Technology matters when it supports a decision.",
			body: "Instead of a cloud of logos, this matrix connects every capability to systems where it was actually applied.",
			matrix: "Project × capability matrix",
			active: "ACTIVE CAPABILITY",
			groups: [
				{ id: "frontend", index: "A", title: "Frontend", description: "Fast, clear interfaces designed to evolve from a prototype into a real product.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Next.js", "Mapbox"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "backend", index: "B", title: "Backend", description: "APIs, data and asynchronous processes that support reliable experiences and useful automation.", skills: ["TypeScript", "Python", "PHP", "Node.js", "Laravel", "MySQL", "MongoDB", "REST", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "devops", index: "C", title: "Systems", description: "Infrastructure, deployments and integrations that take an idea from a local environment into production.", skills: ["Linux", "Docker", "GitHub Actions", "Cloudflare", "Vercel", "Netlify", "Observability"], evidence: ["Whatsper", "NotiAuto", "Open Source"] },
				{ id: "ai", index: "D", title: "Artificial Intelligence", description: "Models, agents, voice and automation built around concrete tasks—not empty demonstrations.", skills: ["OpenAI", "Hugging Face", "Llama", "TensorFlow", "PyTorch", "TTS", "NLP"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
			],
		},
		contact: {
			kicker: "04 / CONTACT",
			title: "What signal do you want to turn into a product?",
			body: "Tell me about the problem, repetitive process or idea you want to take further. I reply personally.",
			status: "CHANNEL OPEN",
			response: "Estimated reply · 24–48 h",
			name: "Name",
			email: "Email",
			message: "Project context",
			placeholder: "What happens today, what should change and who it is for…",
			send: "Send context",
			sending: "Sending…",
			success: "Message received. Thank you for the context; I will reply personally.",
			error: "It could not be sent right now. You can message me on LinkedIn and we can continue there.",
			privacy: "I will only use your information to reply to this message.",
			linkedin: "Talk on LinkedIn",
		},
		footer: { note: "Designed and built by Andres Aya", back: "Back to top" },
	},
} as const;

const FEATURED_CASES = {
	whatsper: {
		input: { es: "Mensaje empresarial", en: "Business message" },
		output: { es: "Conversación entregada", en: "Conversation delivered" },
		challenge: { es: "Mantener el contacto con clientes a través de WhatsApp sin convertir cada envío en una tarea manual.", en: "Keep customer communication moving through WhatsApp without turning every send into a manual task." },
		contribution: { es: "Producto SaaS, experiencia web, lógica de mensajería e integraciones alrededor de WhatsApp.", en: "SaaS product, web experience, messaging logic and WhatsApp-centered integrations." },
		proof: { es: "Producto web publicado", en: "Live web product" },
	},
	notiauto: {
		input: { es: "Obligación por vencer", en: "Upcoming obligation" },
		output: { es: "Alerta a tiempo", en: "Timely alert" },
		challenge: { es: "Hacer visibles vencimientos de tránsito y seguros antes de que el olvido se convierta en un problema.", en: "Make traffic and insurance deadlines visible before forgetting them becomes a problem." },
		contribution: { es: "Monitoreo de datos, automatización, backend y notificaciones por correo y WhatsApp.", en: "Data monitoring, automation, backend and email and WhatsApp notifications." },
		proof: { es: "Sistema de monitoreo publicado", en: "Live monitoring system" },
	},
	"edge-tts": {
		input: { es: "Texto + voz", en: "Text + voice" },
		output: { es: "Audio generado", en: "Generated audio" },
		challenge: { es: "Simplificar el acceso desde Node y Bun a voces de Microsoft Edge sin exigir una API key.", en: "Simplify access from Node and Bun to Microsoft Edge voices without requiring an API key." },
		contribution: { es: "API de librería, compatibilidad de runtimes, SSML y una experiencia de uso directa.", en: "Library API, runtime compatibility, SSML and a direct developer experience." },
		proof: { es: "Paquete open source adoptado por la comunidad", en: "Community-adopted open-source package" },
	},
} as const;

const JOURNEY_STAGES = [
	{ key: "learning", date: { es: "Junio 2013", en: "June 2013" }, commit: "init: learn PHP" },
	{ key: "computer", date: { es: "Agosto 2014", en: "August 2014" }, commit: "feat: get first computer" },
	{ key: "linux", date: { es: "Julio 2015", en: "July 2015" }, commit: "build: deploy first VPS" },
	{ key: "webdev", date: { es: "Febrero 2016", en: "February 2016" }, commit: "feat: build dynamic web" },
	{ key: "university", date: { es: "Septiembre 2017", en: "September 2017" }, commit: "learn: systems engineering" },
	{ key: "firstJob", date: { es: "Febrero 2018", en: "February 2018" }, commit: "teach: robotics and algorithms" },
	{ key: "fullstack", date: { es: "Febrero 2019", en: "February 2019" }, commit: "career: become fullstack" },
	{ key: "whatsper", date: { es: "Noviembre 2022", en: "November 2022" }, commit: "product: launch Whatsper" },
	{ key: "notiauto", date: { es: "Mayo 2023", en: "May 2023" }, commit: "product: create NotiAuto" },
	{ key: "chatbot", date: { es: "Julio 2023", en: "July 2023" }, commit: "feat: build chatbots" },
	{ key: "ai", date: { es: "Dic. 2023 — Abr. 2024", en: "Dec. 2023 — Apr. 2024" }, commit: "research: explore AI" },
	{ key: "tech", date: { es: "Nov. — Dic. 2024", en: "Nov. — Dec. 2024" }, commit: "learn: complete AI course" },
	{ key: "future", date: { es: "Enero 2025 — Presente", en: "January 2025 — Present" }, commit: "chore: keep learning" },
] as const;

const JOURNEY_RELEASES = [
	{ id: "origin", version: "v0.1", range: "2013—2014", stages: [0, 1], label: { es: "Curiosidad", en: "Curiosity" } },
	{ id: "systems", version: "v1.0", range: "2015—2016", stages: [2, 3], label: { es: "Sistemas", en: "Systems" } },
	{ id: "career", version: "v2.0", range: "2017—2019", stages: [4, 5, 6], label: { es: "Profesión", en: "Career" } },
	{ id: "products", version: "v3.0", range: "2022—2023", stages: [7, 8, 9], label: { es: "Productos", en: "Products" } },
	{ id: "intelligence", version: "v4.0", range: "2023—NOW", stages: [10, 11, 12], label: { es: "Inteligencia", en: "Intelligence" } },
] as const;

const STORY_LINKS = {
	PHP: "https://www.php.net/",
	"proyectos posteriores": "#projects",
	"subsequent projects": "#projects",
	Whatsper: "https://whatsper.co/",
	NotiAuto: "https://notiauto.co/",
	ChatBot: "https://github.com/andresayac/bot-wa-bing-ai/",
	"Curso de IA": "https://storage.googleapis.com/certificados_algorand_public/Images/7_V_8_IA_1076201754.png",
};

const EVIDENCE_ROWS = [
	{ project: "Whatsper", capabilities: ["frontend", "backend", "devops"] },
	{ project: "NotiAuto", capabilities: ["backend", "devops"] },
	{ project: "Edge TTS", capabilities: ["backend", "devops", "ai"] },
	{ project: "FlowKit", capabilities: ["backend", "ai"] },
	{ project: "TransmiApp", capabilities: ["frontend", "backend"] },
] as const;

function usePageSignals(sectionIds: string[]) {
	const [activeSection, setActiveSection] = useState("");

	useEffect(() => {
		let frame = 0;
		const updateProgress = () => {
			window.cancelAnimationFrame(frame);
			frame = window.requestAnimationFrame(() => {
				const range = document.documentElement.scrollHeight - window.innerHeight;
				const progress = range > 0 ? window.scrollY / range : 0;
				document.documentElement.style.setProperty("--page-progress", `${progress}`);
			});
		};
		window.addEventListener("scroll", updateProgress, { passive: true });
		updateProgress();
		return () => {
			window.cancelAnimationFrame(frame);
			window.removeEventListener("scroll", updateProgress);
		};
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

	return activeSection;
}

function moveTabFocus(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, activate: (next: number) => void) {
	let next = index;
	if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % count;
	else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + count) % count;
	else if (event.key === "Home") next = 0;
	else if (event.key === "End") next = count - 1;
	else return;

	event.preventDefault();
	activate(next);
	const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']");
	tabs?.[next]?.focus();
}

function ArrowIcon() {
	return <span aria-hidden="true">↗</span>;
}

function Header({ activeSection }: { activeSection: string }) {
	const { language } = useLanguage();
	const { actualTheme, setTheme } = useTheme();
	const copy = COPY[language];
	const links = [
		{ id: "projects", label: copy.nav.projects },
		{ id: "trajectory", label: copy.nav.trajectory },
		{ id: "capabilities", label: copy.nav.capabilities },
		{ id: "contact", label: copy.nav.contact },
	];

	return (
		<>
			<a className="skip-link" href="#main-content">{language === "es" ? "Saltar al contenido" : "Skip to content"}</a>
			<header className="core-header">
				<a className="core-logo" href="#top" aria-label={language === "es" ? "Andres Aya — inicio" : "Andres Aya — home"}>
					<span className="logo-mark">AA</span>
					<span className="logo-system"><i /> {copy.headerStatus}</span>
				</a>
				<nav className="desktop-nav" aria-label={language === "es" ? "Principal" : "Primary"}>
					{links.map((link) => (
						<a key={link.id} href={`#${link.id}`} aria-current={activeSection === link.id ? "location" : undefined} className={activeSection === link.id ? "active" : ""}>
							{link.label}
						</a>
					))}
				</nav>
				<div className="interface-controls">
					<a className="language-link" href={language === "es" ? "/en/" : "/"} lang={language === "es" ? "en" : "es"} hrefLang={language === "es" ? "en" : "es"} aria-label={language === "es" ? "Read in English" : "Leer en español"}>
						{language === "es" ? "EN" : "ES"}
					</a>
					<button type="button" onClick={() => setTheme(actualTheme === "dark" ? "light" : "dark")} aria-label={language === "es" ? `Cambiar a tema ${actualTheme === "dark" ? "claro" : "oscuro"}` : `Switch to ${actualTheme === "dark" ? "light" : "dark"} theme`}>
						<span aria-hidden="true">{actualTheme === "dark" ? "☼" : "◐"}</span>
					</button>
					<a className="header-cta" href="#contact">{copy.headerCta}</a>
				</div>
				<div className="page-progress" aria-hidden="true"><span /></div>
			</header>
			<nav className="mobile-dock" aria-label={language === "es" ? "Navegación móvil" : "Mobile navigation"}>
				{links.map((link, index) => (
					<a key={link.id} href={`#${link.id}`} aria-current={activeSection === link.id ? "location" : undefined} className={activeSection === link.id ? "active" : ""}>
						<span>0{index + 1}</span>{link.label}
					</a>
				))}
			</nav>
		</>
	);
}

function HeroSignalMap() {
	const { language } = useLanguage();
	const copy = COPY[language].hero;
	const lanes = [
		{ id: "whatsper" as const, input: language === "es" ? "mensaje" : "message", output: language === "es" ? "conversación" : "conversation" },
		{ id: "notiauto" as const, input: language === "es" ? "vencimiento" : "deadline", output: language === "es" ? "alerta" : "alert" },
		{ id: "edge-tts" as const, input: language === "es" ? "texto" : "text", output: language === "es" ? "voz" : "voice" },
	];

	return (
		<div className="hero-system-map" aria-label={language === "es" ? "Mapa de tres sistemas desarrollados por Andres Aya" : "Map of three systems built by Andres Aya"}>
			<div className="map-titlebar"><span>{copy.mapLabel}</span><span className="online"><i /> ONLINE</span></div>
			<div className="map-columns" aria-hidden="true"><span>{copy.signal}</span><span>SYSTEM</span><span>{copy.result}</span></div>
			<div className="signal-lanes">
				{lanes.map((lane, index) => (
					<div className="signal-lane" key={lane.id} style={{ "--lane-delay": `${index * 0.55}s` } as React.CSSProperties}>
						<span className="signal-terminal">{lane.input}</span>
						<span className="signal-track" aria-hidden="true"><i /></span>
						<span className={`signal-hub ${lane.id}`}><ProjectMark id={lane.id} /></span>
						<span className="signal-track outgoing" aria-hidden="true"><i /></span>
						<strong>{lane.output}</strong>
					</div>
				))}
			</div>
			<div className="map-footer">
				<div className="map-profile"><Image priority src="/afaya.jpg" alt={copy.portraitAlt} width={48} height={48} /><span><small>BUILT BY</small><strong>ANDRES AYA</strong></span></div>
				<span>{copy.mapStatus}</span>
			</div>
		</div>
	);
}

function Hero() {
	const { language } = useLanguage();
	const copy = COPY[language].hero;

	return (
		<section className="core-hero" id="top" aria-labelledby="hero-title">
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
					<a className="core-button primary" href="#projects">{copy.primary}<ArrowIcon /></a>
					<a className="core-button secondary" href="#trajectory">{copy.secondary}</a>
				</div>
				<div className="hero-meta">
					<span className="availability"><i />{copy.availability}</span>
					<span>{copy.location}</span>
				</div>
			</div>
			<HeroSignalMap />
		</section>
	);
}

function Metrics() {
	const { language } = useLanguage();
	return (
		<div className="core-metrics" aria-label={language === "es" ? "Resumen profesional" : "Professional summary"}>
			{COPY[language].metrics.map((metric, index) => (
				<div className="metric" key={metric.label}>
					<span className="metric-index">0{index + 1}</span>
					<strong>{metric.value}</strong>
					<div><span>{metric.label}</span><p>{metric.detail}</p></div>
				</div>
			))}
		</div>
	);
}

function SectionHeading({ id, kicker, title, body }: { id: string; kicker: string; title: string; body: string }) {
	return (
		<header className="section-intro">
			<p className="system-kicker">{kicker}</p>
			<div className="section-title-row">
				<h2 id={id}>{title}</h2>
				<p>{body}</p>
			</div>
		</header>
	);
}

function ProjectSignalVisual({ project }: { project: Project }) {
	const { language } = useLanguage();
	const details = FEATURED_CASES[project.id as keyof typeof FEATURED_CASES];
	const id = project.id as "whatsper" | "notiauto" | "edge-tts";

	return (
		<div className="project-signal-visual" aria-label={`${project.name}: ${details.input[language]} → ${details.output[language]}`}>
			<div className="visual-chrome"><span>SIGNAL ROUTE / {project.name.toUpperCase()}</span><span>PRODUCTION</span></div>
			<div className="project-route">
				<span className="route-endpoint"><small>INPUT</small><strong>{details.input[language]}</strong></span>
				<span className="route-line" aria-hidden="true"><i /></span>
				<span className={`route-core ${id}`}><ProjectMark id={id} /></span>
				<span className="route-line" aria-hidden="true"><i /></span>
				<span className="route-endpoint output"><small>OUTPUT</small><strong>{details.output[language]}</strong></span>
			</div>
			<div className="route-log" aria-hidden="true"><span>✓ input received</span><span>✓ system processed</span><span>✓ outcome delivered</span></div>
		</div>
	);
}

function ProjectsSection() {
	const { language } = useLanguage();
	const copy = COPY[language].projects;
	const featuredIds = ["whatsper", "notiauto", "edge-tts"];
	const featured = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean) as Project[];
	const archive = projects.filter((project) => !featuredIds.includes(project.id));

	return (
		<section className="core-section projects-section" id="projects" aria-labelledby="projects-title">
			<SectionHeading id="projects-title" kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="mission-list">
				{featured.map((project, index) => {
					const details = FEATURED_CASES[project.id as keyof typeof FEATURED_CASES];
					return (
						<article className="mission-card" key={project.id} aria-labelledby={`project-${project.id}`}>
							<ProjectSignalVisual project={project} />
							<div className="mission-content">
								<div className="mission-label"><span>0{index + 1}</span>{copy.featured}</div>
								<h3 id={`project-${project.id}`}>{project.name}</h3>
								<p className="mission-summary">{project.description[language]}</p>
								<dl className="case-facts">
									<div><dt>{copy.challenge}</dt><dd>{details.challenge[language]}</dd></div>
									<div><dt>{copy.contribution}</dt><dd>{details.contribution[language]}</dd></div>
									<div><dt>{copy.proof}</dt><dd>{details.proof[language]}</dd></div>
								</dl>
								<div className="mission-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
								<div className="mission-actions">
									<a className="case-link" href={`${language === "en" ? "/en" : ""}/projects/${project.id}/`}>{copy.caseStudy}<ArrowIcon /></a>
									<a href={project.href} target="_blank" rel="noreferrer">{copy.open}<ArrowIcon /></a>
									{project.repo && project.repo !== project.href ? <a className="muted" href={project.repo} target="_blank" rel="noreferrer">{copy.source}</a> : null}
								</div>
							</div>
						</article>
					);
				})}
			</div>

			<div className="archive-header">
				<div><p className="system-kicker">LAB / {String(archive.length).padStart(2, "0")}</p><h3>{copy.library}</h3></div>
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
	const [active, setActive] = useState(0);
	const current = JOURNEY_STAGES[active];
	const currentTitle = JOURNEY_COPY[current.key].title[language];
	const currentText = JOURNEY_COPY[current.key].content[language];
	const releaseIndex = Math.max(0, JOURNEY_RELEASES.findIndex((release) => release.stages.includes(active as never)));
	const release = JOURNEY_RELEASES[releaseIndex];

	const activateRelease = (index: number) => setActive(JOURNEY_RELEASES[index].stages[0]);

	return (
		<section className="core-section journey-section" id="trajectory" aria-labelledby="journey-title">
			<SectionHeading id="journey-title" kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="journey-console">
				<div className="release-tabs" role="tablist" aria-label={language === "es" ? "Versiones de la trayectoria" : "Career versions"}>
					{JOURNEY_RELEASES.map((item, index) => (
						<button
							key={item.id}
							id={`release-tab-${item.id}`}
							type="button"
							role="tab"
							aria-selected={releaseIndex === index}
							aria-controls="journey-panel"
							tabIndex={releaseIndex === index ? 0 : -1}
							onClick={() => activateRelease(index)}
							onKeyDown={(event) => moveTabFocus(event, index, JOURNEY_RELEASES.length, activateRelease)}
							className={releaseIndex === index ? "active" : ""}
						>
							<span>{item.version}</span><strong>{item.label[language]}</strong><small>{item.range}</small>
						</button>
					))}
				</div>

				<div className="journey-workspace" id="journey-panel" role="tabpanel" aria-labelledby={`release-tab-${release.id}`}>
					<div className="commit-list" aria-label={language === "es" ? "Commits de esta versión" : "Commits in this version"}>
						<div className="commit-list-title"><span>{release.version}</span><strong>{release.label[language]}</strong></div>
						{release.stages.map((stageIndex) => {
							const stage = JOURNEY_STAGES[stageIndex];
							return (
								<button key={stage.key} type="button" aria-pressed={active === stageIndex} onClick={() => setActive(stageIndex)} className={active === stageIndex ? "active" : ""}>
									<i aria-hidden="true" /><span><small>{stage.date[language]}</small><strong>{JOURNEY_COPY[stage.key].title[language]}</strong></span>
								</button>
							);
						})}
					</div>

					<article className="commit-detail">
						<div className="display-grid" aria-hidden="true" />
						<div className="display-top"><span>git show career/{String(active + 1).padStart(2, "0")}</span><span>{copy.commit}</span></div>
						<strong className="display-year" aria-hidden="true">{String(active + 1).padStart(2, "0")}</strong>
						<p className="display-date">{current.date[language]}</p>
						<p className="display-code">{current.commit}</p>
						<h3>{currentTitle}</h3>
						<div className="display-copy"><TextWithLinks text={currentText} links={STORY_LINKS} /></div>
						<p className="sr-only" aria-live="polite">{language === "es" ? `Hito ${active + 1} de ${JOURNEY_STAGES.length}: ${currentTitle}` : `Milestone ${active + 1} of ${JOURNEY_STAGES.length}: ${currentTitle}`}</p>
						<div className="history-controls">
							<button type="button" onClick={() => setActive((value) => Math.max(0, value - 1))} disabled={active === 0}>← {copy.previous}</button>
							<span>{active + 1} / {JOURNEY_STAGES.length}</span>
							<button type="button" onClick={() => setActive((value) => Math.min(JOURNEY_STAGES.length - 1, value + 1))} disabled={active === JOURNEY_STAGES.length - 1}>{copy.next} →</button>
						</div>
					</article>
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

	return (
		<section className="core-section capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
			<SectionHeading id="capabilities-title" kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="capability-interface">
				<div className="capability-matrix-shell">
					<div className="matrix-titlebar"><span>{copy.matrix}</span><span>evidence.json</span></div>
					<div className="capability-tabs" role="tablist" aria-label={language === "es" ? "Capacidades" : "Capabilities"}>
						{copy.groups.map((group, index) => (
							<button
								key={group.id}
								id={`capability-tab-${group.id}`}
								type="button"
								role="tab"
								aria-selected={active === index}
								aria-controls="capability-panel"
								tabIndex={active === index ? 0 : -1}
								onClick={() => setActive(index)}
								onKeyDown={(event) => moveTabFocus(event, index, copy.groups.length, setActive)}
								className={active === index ? "active" : ""}
							>
								<span>{group.index}</span>{group.title}
							</button>
						))}
					</div>
					<div className="matrix-scroll">
						<table>
							<thead><tr><th scope="col">PROJECT</th>{copy.groups.map((group, index) => <th scope="col" key={group.id} className={active === index ? "active" : ""}><span>{group.index}</span></th>)}</tr></thead>
							<tbody>
								{EVIDENCE_ROWS.map((row) => (
									<tr key={row.project}>
										<th scope="row">{row.project}</th>
										{copy.groups.map((group, index) => <td key={group.id} className={active === index ? "active" : ""}>{row.capabilities.includes(group.id as never) ? <span aria-label={language === "es" ? "Aplicada" : "Applied"}>●</span> : <i aria-hidden="true">—</i>}</td>)}
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				<div className="capability-panel" id="capability-panel" role="tabpanel" aria-labelledby={`capability-tab-${selected.id}`}>
					<div className="panel-number">/ {selected.index}</div>
					<p className="system-kicker">{copy.active}</p>
					<h3>{selected.title}</h3>
					<p className="panel-description">{selected.description}</p>
					<div className="skill-matrix">{selected.skills.map((skill, index) => <span key={skill}><i>{String(index + 1).padStart(2, "0")}</i>{skill}</span>)}</div>
					<div className="evidence"><span>{language === "es" ? "APLICADA EN" : "APPLIED IN"}</span>{selected.evidence.map((item) => <strong key={item}>{item}</strong>)}</div>
				</div>
			</div>
		</section>
	);
}

function ContactSection() {
	const { language } = useLanguage();
	const copy = COPY[language].contact;
	const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setStatus("sending");
		const form = event.currentTarget;
		try {
			const response = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
			const result = await response.json();
			if (!response.ok || !result.success) throw new Error("Form submission failed");
			form.reset();
			setStatus("success");
		} catch {
			setStatus("error");
		}
	};

	return (
		<section className="core-section contact-section" id="contact" aria-labelledby="contact-title">
			<div className="contact-shell">
				<div className="contact-copy">
					<p className="system-kicker">{copy.kicker}</p>
					<div className="channel-status"><i />{copy.status}</div>
					<h2 id="contact-title">{copy.title}</h2>
					<p>{copy.body}</p>
					<span className="response-time">{copy.response}</span>
					<a className="contact-linkedin" href="https://www.linkedin.com/in/andres-aya/" target="_blank" rel="noreferrer"><LinkedIn />{copy.linkedin}<ArrowIcon /></a>
				</div>
				<form action="https://api.web3forms.com/submit" method="POST" className="core-form" onSubmit={submit} aria-busy={status === "sending"}>
					<input type="hidden" name="access_key" value="8f318ca1-3e10-4ac9-8086-b0d9366e272b" />
					<input type="hidden" name="subject" value="Nuevo contacto desde afaya.com.co" />
					<input type="hidden" name="from_name" value="Portafolio de Andres Aya" />
					<label htmlFor="contact-name"><span>01</span>{copy.name}<input id="contact-name" name="name" type="text" autoComplete="name" required /></label>
					<label htmlFor="contact-email"><span>02</span>{copy.email}<input id="contact-email" name="email" type="email" autoComplete="email" required /></label>
					<label className="full" htmlFor="contact-message"><span>03</span>{copy.message}<textarea id="contact-message" name="message" placeholder={copy.placeholder} rows={5} required /></label>
					<input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
					<button className="core-button primary" type="submit" disabled={status === "sending"}>{status === "sending" ? copy.sending : copy.send}<ArrowIcon /></button>
					<p className="form-privacy">{copy.privacy}</p>
					<div className={`form-status ${status}`} role="status" aria-live="polite">{status === "success" ? copy.success : status === "error" ? copy.error : ""}</div>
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
			<p>© {new Date().getFullYear()} · AFAYA.COM.CO · PRODUCTS THAT MOVE SIGNALS</p>
		</footer>
	);
}

export function DigitalExperience() {
	const { language } = useLanguage();
	const sectionIds = useMemo(() => ["projects", "trajectory", "capabilities", "contact"], []);
	const activeSection = usePageSignals(sectionIds);

	useEffect(() => {
		document.documentElement.lang = language;
	}, [language]);

	return (
		<>
			<div className="ambient-system" aria-hidden="true"><i /><i /><i /></div>
			<Header activeSection={activeSection} />
			<main className="digital-core" id="main-content">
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
