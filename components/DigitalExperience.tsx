import Image from "next/image";
import { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { JOURNEY_COPY } from "../data/journey";
import { GitHub, LinkedIn, TwitterX } from "./images";
import { ProjectMark } from "./ProjectMark";
import { TextWithLinks } from "./TextWithLinks";

const COPY = {
	es: {
		nav: { projects: "Proyectos", trajectory: "Historia", capabilities: "Perfil", contact: "Contacto" },
		headerStatus: "Disponible para proyectos selectos",
		headerCta: "Hablemos",
		hero: {
			eyebrow: "ANDRES AYA · SOFTWARE ENGINEER · BOGOTÁ",
			line1: "Hola, soy Andres Aya.",
			line2: "Pienso, diseño",
			line3: "y construyo software.",
			body: "Soy ingeniero de software, curioso por oficio y obsesivo con los detalles. Me gusta convertir problemas complejos en experiencias claras, útiles y humanas.",
			primary: "Conocer mi historia",
			secondary: "Ver mi perfil técnico",
			availability: "Disponible para nuevos retos",
			location: "Bogotá · Colombia",
			portraitAlt: "Retrato de Andres Aya",
			profileLabel: "andres.jpg / perfil",
			profileStatus: "PRESENTE",
			profileRole: "FULLSTACK · OPEN SOURCE · IA",
			profileNote: "UNA PERSONA DETRÁS DEL CÓDIGO",
		},
		metrics: [
			{ value: "2013", label: "el comienzo", detail: "El año en que la curiosidad se convirtió en código." },
			{ value: "10+", label: "años creando", detail: "Aprendizaje continuo entre producto, web y sistemas." },
			{ value: "04", label: "áreas conectadas", detail: "Frontend, backend, infraestructura e inteligencia artificial." },
			{ value: "01", label: "forma de trabajar", detail: "Entender primero, construir con intención y cuidar el detalle." },
		],
		popular: {
			kicker: "SELECCIÓN / 03",
			title: "Proyectos más populares",
			body: "Una muestra breve de productos y herramientas que han encontrado usuarios, comunidad y vida propia.",
			all: "Ver todos los proyectos",
			types: ["Mensajería · SaaS", "Monitoreo · Automatización", "Voz · Open source"],
		},
		journey: {
			kicker: "01 / MI HISTORIA",
			title: "Antes del código hubo curiosidad. Después, una historia propia.",
			body: "Trece momentos que cuentan de dónde vengo, qué fui aprendiendo y cómo cambió mi forma de pensar. No es un currículum: es el camino.",
			previous: "Anterior",
			next: "Siguiente",
			commit: "commit activo",
		},
		capabilities: {
			kicker: "02 / CÓMO TRABAJO",
			title: "Veo el producto completo, incluso cuando trabajo en una sola capa.",
			body: "Mi perfil no cabe en una lista de logos. Combino criterio visual, ingeniería, sistemas e inteligencia artificial según lo que el problema necesita.",
			matrix: "Perfil multidisciplinario",
			active: "ÁREA ACTIVA",
			groups: [
				{ id: "frontend", index: "A", title: "Frontend", description: "Construyo interfaces legibles, rápidas y accesibles. La estética importa, pero siempre al servicio de comprender y actuar.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Next.js", "Mapbox"], evidence: ["Claridad visual", "Accesibilidad", "Rendimiento"] },
				{ id: "backend", index: "B", title: "Backend", description: "Diseño APIs, datos y procesos asíncronos pensando en confiabilidad, mantenimiento y una experiencia consistente de extremo a extremo.", skills: ["TypeScript", "Python", "PHP", "Node.js", "Laravel", "MySQL", "MongoDB", "REST", "WebSockets"], evidence: ["Arquitectura", "Datos", "Confiabilidad"] },
				{ id: "devops", index: "C", title: "Sistemas", description: "Me interesa que lo construido viva bien en producción: despliegues claros, infraestructura sobria y señales útiles cuando algo falla.", skills: ["Linux", "Docker", "GitHub Actions", "Cloudflare", "Vercel", "Netlify", "Observabilidad"], evidence: ["Despliegue", "Observabilidad", "Continuidad"] },
				{ id: "ai", index: "D", title: "Inteligencia Artificial", description: "Uso modelos, agentes y voz cuando mejoran una tarea concreta. La tecnología entra después de entender a la persona y el contexto.", skills: ["OpenAI", "Hugging Face", "Llama", "TensorFlow", "PyTorch", "TTS", "NLP"], evidence: ["Utilidad", "Contexto", "Criterio"] },
			],
		},
		contact: {
			kicker: "03 / CONTACTO",
			title: "Si mi forma de pensar conecta contigo, conversemos.",
			body: "Puede ser una oportunidad, una colaboración o simplemente una buena conversación sobre tecnología y producto. Respondo personalmente.",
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
		nav: { projects: "Projects", trajectory: "Story", capabilities: "Profile", contact: "Contact" },
		headerStatus: "Available for selected projects",
		headerCta: "Let's talk",
		hero: {
			eyebrow: "ANDRES AYA · SOFTWARE ENGINEER · BOGOTÁ",
			line1: "Hi, I’m Andres Aya.",
			line2: "I think, design",
			line3: "and build software.",
			body: "I am a software engineer, curious by trade and obsessive about details. I enjoy turning complex problems into clear, useful and human experiences.",
			primary: "Read my story",
			secondary: "See my technical profile",
			availability: "Available for new challenges",
			location: "Bogotá · Colombia",
			portraitAlt: "Portrait of Andres Aya",
			profileLabel: "andres.jpg / profile",
			profileStatus: "PRESENT",
			profileRole: "FULLSTACK · OPEN SOURCE · AI",
			profileNote: "A PERSON BEHIND THE CODE",
		},
		metrics: [
			{ value: "2013", label: "the beginning", detail: "The year curiosity became code." },
			{ value: "10+", label: "years creating", detail: "Continuous learning across product, web and systems." },
			{ value: "04", label: "connected fields", detail: "Frontend, backend, infrastructure and artificial intelligence." },
			{ value: "01", label: "way of working", detail: "Understand first, build with intent and care for the details." },
		],
		popular: {
			kicker: "SELECTED / 03",
			title: "Most popular projects",
			body: "A brief selection of products and tools that have found users, community and a life of their own.",
			all: "View all projects",
			types: ["Messaging · SaaS", "Monitoring · Automation", "Voice · Open source"],
		},
		journey: {
			kicker: "01 / MY STORY",
			title: "Before code there was curiosity. Then, a story of my own.",
			body: "Thirteen moments about where I came from, what I learned and how my thinking changed. This is not a résumé; it is the path.",
			previous: "Previous",
			next: "Next",
			commit: "active commit",
		},
		capabilities: {
			kicker: "02 / HOW I WORK",
			title: "I see the whole product, even when I work on one layer.",
			body: "My profile does not fit in a wall of logos. I combine visual judgment, engineering, systems and artificial intelligence around what the problem needs.",
			matrix: "Multidisciplinary profile",
			active: "ACTIVE FIELD",
			groups: [
				{ id: "frontend", index: "A", title: "Frontend", description: "I build legible, fast and accessible interfaces. Aesthetics matter, but always in service of understanding and action.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Next.js", "Mapbox"], evidence: ["Visual clarity", "Accessibility", "Performance"] },
				{ id: "backend", index: "B", title: "Backend", description: "I design APIs, data and asynchronous processes with reliability, maintenance and a consistent end-to-end experience in mind.", skills: ["TypeScript", "Python", "PHP", "Node.js", "Laravel", "MySQL", "MongoDB", "REST", "WebSockets"], evidence: ["Architecture", "Data", "Reliability"] },
				{ id: "devops", index: "C", title: "Systems", description: "I care about how software lives in production: clear deployments, sober infrastructure and useful signals when something fails.", skills: ["Linux", "Docker", "GitHub Actions", "Cloudflare", "Vercel", "Netlify", "Observability"], evidence: ["Deployment", "Observability", "Continuity"] },
				{ id: "ai", index: "D", title: "Artificial Intelligence", description: "I use models, agents and voice when they improve a concrete task. Technology comes after understanding the person and context.", skills: ["OpenAI", "Hugging Face", "Llama", "TensorFlow", "PyTorch", "TTS", "NLP"], evidence: ["Utility", "Context", "Judgment"] },
			],
		},
		contact: {
			kicker: "03 / CONTACT",
			title: "If the way I think resonates with you, let’s talk.",
			body: "It can be an opportunity, a collaboration or simply a good conversation about technology and product. I reply personally.",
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
	"proyectos posteriores": "/projects/",
	"subsequent projects": "/en/projects/",
	Whatsper: "https://whatsper.co/",
	NotiAuto: "https://notiauto.co/",
	ChatBot: "https://github.com/andresayac/bot-wa-bing-ai/",
	"Curso de IA": "https://storage.googleapis.com/certificados_algorand_public/Images/7_V_8_IA_1076201754.png",
};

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
	const languageRoot = language === "en" ? "/en" : "";
	const links = [
		{ id: "trajectory", label: copy.nav.trajectory, href: "#trajectory" },
		{ id: "capabilities", label: copy.nav.capabilities, href: "#capabilities" },
		{ id: "projects", label: copy.nav.projects, href: `${languageRoot}/projects/`, page: true },
		{ id: "contact", label: copy.nav.contact, href: "#contact" },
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
						<a key={link.id} href={link.href} aria-current={!link.page && activeSection === link.id ? "location" : undefined} className={!link.page && activeSection === link.id ? "active" : ""}>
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
					<a key={link.id} href={link.href} aria-current={!link.page && activeSection === link.id ? "location" : undefined} className={!link.page && activeSection === link.id ? "active" : ""}>
						<span>0{index + 1}</span>{link.label}
					</a>
				))}
			</nav>
		</>
	);
}

function HeroPortrait() {
	const { language } = useLanguage();
	const copy = COPY[language].hero;

	return (
		<div className="identity-module">
			<div className="module-topline"><span>{copy.profileLabel}</span><span className="online"><i /> {copy.profileStatus}</span></div>
			<div className="portrait-window">
				<Image priority src="/afaya.jpg" alt={copy.portraitAlt} fill sizes="(max-width: 900px) 88vw, 470px" />
				<div className="portrait-shade" aria-hidden="true" />
				<span className="portrait-index" aria-hidden="true">AA / 01</span>
				<span className="portrait-note">{copy.profileNote}</span>
			</div>
			<div className="module-data">
				<div><span>ANDRES AYA</span><strong>SOFTWARE ENGINEER</strong></div>
				<small>{copy.profileRole}</small>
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
					<a className="core-button primary" href="#trajectory">{copy.primary}<ArrowIcon /></a>
					<a className="core-button secondary" href="#capabilities">{copy.secondary}</a>
				</div>
				<div className="hero-meta">
					<span className="availability"><i />{copy.availability}</span>
					<span>{copy.location}</span>
				</div>
			</div>
			<HeroPortrait />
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

const POPULAR_PROJECTS = [
	{ id: "whatsper", name: "Whatsper" },
	{ id: "notiauto", name: "NotiAuto" },
	{ id: "edge-tts", name: "Edge TTS" },
] as const;

function PopularProjects() {
	const { language } = useLanguage();
	const copy = COPY[language].popular;
	const prefix = language === "en" ? "/en" : "";

	return (
		<section className="popular-projects" aria-labelledby="popular-projects-title">
			<div className="popular-projects-intro">
				<p className="system-kicker">{copy.kicker}</p>
				<h2 id="popular-projects-title">{copy.title}</h2>
				<p>{copy.body}</p>
			</div>
			<div className="popular-projects-rail">
				{POPULAR_PROJECTS.map((project, index) => (
					<a key={project.id} href={`${prefix}/projects/${project.id}/`} aria-label={`${project.name} — ${copy.types[index]}`}>
						<span>0{index + 1}</span>
						<div className={project.id}><ProjectMark id={project.id} /></div>
						<small>{copy.types[index]}</small>
						<i aria-hidden="true">↗</i>
					</a>
				))}
			</div>
			<a className="popular-projects-all" href={`${prefix}/projects/`}>{copy.all}<ArrowIcon /></a>
		</section>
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
				<div className="capability-selector">
					<div className="matrix-titlebar"><span>{copy.matrix}</span><span>profile.json</span></div>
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
					<div className="profile-manifesto">
						<span>01</span>
						<p>{language === "es" ? "No me interesa parecer experto en todo. Me interesa hacer las preguntas correctas, aprender rápido y entregar algo que se sienta pensado." : "I am not interested in looking like an expert in everything. I care about asking the right questions, learning fast and delivering something that feels considered."}</p>
					</div>
				</div>

				<div className="capability-panel" id="capability-panel" role="tabpanel" aria-labelledby={`capability-tab-${selected.id}`}>
					<div className="panel-number">/ {selected.index}</div>
					<p className="system-kicker">{copy.active}</p>
					<h3>{selected.title}</h3>
					<p className="panel-description">{selected.description}</p>
					<div className="skill-matrix">{selected.skills.map((skill, index) => <span key={skill}><i>{String(index + 1).padStart(2, "0")}</i>{skill}</span>)}</div>
					<div className="evidence"><span>{language === "es" ? "PRIORIZO" : "I PRIORITIZE"}</span>{selected.evidence.map((item) => <strong key={item}>{item}</strong>)}</div>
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
			<p>© {new Date().getFullYear()} · AFAYA.COM.CO · CURIOSITY WITH INTENTION</p>
		</footer>
	);
}

export function DigitalExperience() {
	const { language } = useLanguage();
	const sectionIds = useMemo(() => ["trajectory", "capabilities", "contact"], []);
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
				<PopularProjects />
				<JourneySection />
				<CapabilitiesSection />
				<ContactSection />
			</main>
			<Footer />
		</>
	);
}
