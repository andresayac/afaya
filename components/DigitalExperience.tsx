import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { projects, Project } from "../data/projects";
import { useScramble } from "../hooks/useScramble";
import { GitHub, LinkedIn, TwitterX } from "./images";
import { EdgeTtsLogo } from "./icons/EdgeTtsLogo";
import { NotiAutoLogo } from "./icons/NotiAutoLogo";
import { WhatsperLogo } from "./icons/WhatsperLogo";
import { TextWithLinks } from "./TextWithLinks";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const COPY = {
	es: {
		nav: { projects: "Proyectos", trajectory: "Trayectoria", capabilities: "Capacidades", contact: "Contacto" },
		headerStatus: "Disponible para proyectos",
		hero: {
			eyebrow: "SOFTWARE ENGINEER · FULLSTACK DEVELOPER",
			line1: "Desarrollo software",
			line2: "para convertir ideas",
			line3: "en productos reales.",
			body: "Construyo productos digitales, bots, automatizaciones y herramientas open source que resuelven problemas reales.",
			primary: "Explorar mi trabajo",
			secondary: "Iniciar proyecto",
			availability: "Disponible para proyectos selectos",
			location: "Bogotá · Colombia",
			core: "PERFIL DE DESARROLLADOR",
			coreStatus: "READY",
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
			kicker: "01 / PROYECTOS DESTACADOS",
			title: "Productos con una razón para existir.",
			body: "No son ejercicios visuales. Cada proyecto nace de una necesidad, conecta tecnología con personas y deja una base que puede seguir creciendo.",
			open: "Abrir proyecto",
			source: "Código",
			featured: "PROYECTO DESTACADO",
			library: "Archivo de experimentos",
			libraryBody: "Bots, librerías, herramientas y productos que documentan años de curiosidad aplicada.",
			all: "Ver ecosistema completo",
		},
		journey: {
			kicker: "02 / MI HISTORIA",
			title: "De una computadora compartida a construir productos.",
			body: "Esta es la historia completa: curiosidad, videojuegos, servidores, docencia, ingeniería, productos e inteligencia artificial.",
		},
		capabilities: {
			kicker: "03 / STACK Y EXPERIENCIA",
			title: "Las herramientas con las que construyo.",
			body: "Frontend, backend, infraestructura e inteligencia artificial conectados según las necesidades de cada proyecto.",
			groups: [
				{ id: "frontend", index: "A", file: "frontend.tsx", title: "Frontend", description: "Interfaces rápidas, claras y preparadas para evolucionar desde un prototipo hasta un producto real.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "ExtJS", "Next.js", "TailwindCSS", "Bootstrap"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "backend", index: "B", file: "backend.py", title: "Backend", description: "APIs, datos, procesos asíncronos e integraciones capaces de sostener experiencias confiables.", skills: ["Python", "PHP", "Node.js", "Laravel", "Flask", "Express", "MySQL", "MongoDB", "SQLite", "REST API", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "devops", index: "C", file: "deploy.yml", title: "DevOps", description: "Infraestructura y despliegues para llevar una idea desde el entorno local hasta producción.", skills: ["Linux", "Docker", "Kubernetes", "Git", "GitHub", "GitLab", "Heroku", "Netlify", "Vercel"], evidence: ["SaaS", "Open Source", "Real-time systems"] },
				{ id: "ai", index: "D", file: "intelligence.py", title: "Inteligencia Artificial", description: "Modelos, chatbots y automatizaciones desarrollados alrededor de tareas concretas.", skills: ["TensorFlow", "PyTorch", "DialogFlow", "OpenAI", "Hugging Face", "Llama 3"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
			],
		},
		contact: {
			kicker: "04 / CONTACTO",
			title: "¿Construimos algo que todavía no existe?",
			body: "Cuéntame el problema, la idea o el sistema que quieres llevar más lejos. Respondo personalmente.",
			status: "DISPONIBLE PARA CONVERSAR",
			response: "Respuesta estimada · 24–48 h",
			name: "Nombre",
			email: "Email",
			message: "¿Qué quieres construir?",
			placeholder: "Producto, automatización, IA, colaboración…",
			send: "Enviar mensaje",
		},
		footer: { note: "Diseñado y construido por Andres Aya", back: "Volver al inicio" },
	},
	en: {
		nav: { projects: "Projects", trajectory: "Journey", capabilities: "Capabilities", contact: "Contact" },
		headerStatus: "Available for projects",
		hero: {
			eyebrow: "SOFTWARE ENGINEER · FULLSTACK DEVELOPER",
			line1: "I develop software",
			line2: "that turns ideas",
			line3: "into real products.",
			body: "I build digital products, bots, automations and open source tools that solve real problems.",
			primary: "Explore my work",
			secondary: "Start a project",
			availability: "Available for selected projects",
			location: "Bogotá · Colombia",
			core: "DEVELOPER PROFILE",
			coreStatus: "READY",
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
			kicker: "01 / FEATURED PROJECTS",
			title: "Products with a reason to exist.",
			body: "These are not visual exercises. Every project begins with a need, connects technology with people and leaves a foundation that can keep growing.",
			open: "Open project",
			source: "Source",
			featured: "FEATURED PROJECT",
			library: "Experiment archive",
			libraryBody: "Bots, libraries, tools and products documenting years of applied curiosity.",
			all: "View the full ecosystem",
		},
		journey: {
			kicker: "02 / MY STORY",
			title: "From a shared computer to building products.",
			body: "The complete story: curiosity, videogames, servers, teaching, engineering, products and artificial intelligence.",
		},
		capabilities: {
			kicker: "03 / STACK AND EXPERIENCE",
			title: "The tools I build with.",
			body: "Frontend, backend, infrastructure and artificial intelligence connected according to each project's needs.",
			groups: [
				{ id: "frontend", index: "A", file: "frontend.tsx", title: "Frontend", description: "Fast, clear interfaces prepared to evolve from prototype to real product.", skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "ExtJS", "Next.js", "TailwindCSS", "Bootstrap"], evidence: ["Whatsper", "TransmiApp", "Dayax Music"] },
				{ id: "backend", index: "B", file: "backend.py", title: "Backend", description: "APIs, data, asynchronous processes and integrations that sustain reliable experiences.", skills: ["Python", "PHP", "Node.js", "Laravel", "Flask", "Express", "MySQL", "MongoDB", "SQLite", "REST API", "WebSockets"], evidence: ["NotiAuto", "InstaPick", "Edge TTS"] },
				{ id: "devops", index: "C", file: "deploy.yml", title: "DevOps", description: "Infrastructure and deployments to move an idea from local development into production.", skills: ["Linux", "Docker", "Kubernetes", "Git", "GitHub", "GitLab", "Heroku", "Netlify", "Vercel"], evidence: ["SaaS", "Open Source", "Real-time systems"] },
				{ id: "ai", index: "D", file: "intelligence.py", title: "Artificial Intelligence", description: "Models, chatbots and automations developed around concrete tasks.", skills: ["TensorFlow", "PyTorch", "DialogFlow", "OpenAI", "Hugging Face", "Llama 3"], evidence: ["FlowKit", "ChatGPT WA Bot", "SSML Builder"] },
			],
		},
		contact: {
			kicker: "04 / CONTACT",
			title: "Shall we build something that does not exist yet?",
			body: "Tell me about the problem, the idea or the system you want to take further. I reply personally.",
			status: "AVAILABLE TO TALK",
			response: "Estimated reply · 24–48 h",
			name: "Name",
			email: "Email",
			message: "What do you want to build?",
			placeholder: "Product, automation, AI, collaboration…",
			send: "Send message",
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

const STORY_LINKS = {
	PHP: "https://www.php.net/",
	"proyectos posteriores": "#projects",
	"subsequent projects": "#projects",
	Whatsper: "https://whatsper.co/",
	NotiAuto: "https://notiauto.co/",
	ChatBot: "https://github.com/andresayac/bot-wa-bing-ai/",
	"Curso de IA": "https://storage.googleapis.com/certificados_algorand_public/Images/7_V_8_IA_1076201754.png",
};

function useInterfaceEffects(sectionIds: string[]) {
	const [booting, setBooting] = useState(true);
	const [activeSection, setActiveSection] = useState("");
	const cursorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const visited = sessionStorage.getItem("afaya-dev-portfolio");
		if (reduced || visited) {
			setBooting(false);
			return;
		}

		const timer = window.setTimeout(() => {
			setBooting(false);
			sessionStorage.setItem("afaya-dev-portfolio", "ready");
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
		<>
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
		<nav className="mobile-dock" aria-label={language === "es" ? "Navegación móvil" : "Mobile navigation"}>
			{links.map((link, index) => (
				<a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? "active" : ""}>
					<span>0{index + 1}</span>{link.label}
				</a>
			))}
		</nav>
		</>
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
					<span>profile.ts / andres</span>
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
					<strong>FULLSTACK / OPEN SOURCE / AI</strong>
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
	if (project.logo === "whatsper") {
		return (
			<div className="visual-logo">
				<WhatsperLogo className="whatsper-logo" />
				<span>MESSAGING / SAAS</span>
			</div>
		);
	}
	if (project.logo === "notiauto") {
		return (
			<div className="visual-logo">
				<NotiAutoLogo className="notiauto-logo" />
				<span>MONITORING / AUTOMATION</span>
			</div>
		);
	}
	if (project.logo === "edge-tts") {
		return (
			<div className="visual-logo">
				<EdgeTtsLogo className="edge-tts-logo" />
				<span>VOICE / TYPESCRIPT</span>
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
							<div className="visual-chrome"><span>PROJECT_0{index + 1}</span><span>PRODUCTION</span></div>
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
	const { language, t } = useLanguage();
	const copy = COPY[language].journey;
	const [active, setActive] = useState(0);
	const current = JOURNEY_STAGES[active];
	const currentTitle = t(`about.timeline.${current.key}.title`);
	const currentText = t(`about.timeline.${current.key}.content`);

	useEffect(() => setActive(0), [language]);

	return (
		<section className="core-section journey-section" id="trajectory">
			<SectionHeading kicker={copy.kicker} title={copy.title} body={copy.body} />
			<div className="journey-console">
				<div className="journey-rail" role="tablist" aria-label={language === "es" ? "Etapas de la trayectoria" : "Career stages"}>
					{JOURNEY_STAGES.map((stage, index) => (
						<button key={stage.key} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={active === index ? "active" : ""}>
							<span className="rail-node" /><span className="rail-year">{stage.date[language]}</span><span className="rail-title">{t(`about.timeline.${stage.key}.title`)}</span>
						</button>
					))}
				</div>
				<div className="journey-display" role="tabpanel" aria-live="polite">
					<div className="display-grid" aria-hidden="true" />
					<div className="display-top"><span>git log --career / {String(active + 1).padStart(2, "0")}</span><span>{JOURNEY_STAGES.length} commits</span></div>
					<strong className="display-year">{String(active + 1).padStart(2, "0")}</strong>
					<p className="display-date">{current.date[language]}</p>
					<p className="display-code">{current.commit}</p>
					<h3>{currentTitle}</h3>
					<div className="display-copy"><TextWithLinks text={currentText} links={STORY_LINKS} /></div>
					<div className="history-controls">
						<button type="button" onClick={() => setActive((value) => Math.max(0, value - 1))} disabled={active === 0}>← {language === "es" ? "Anterior" : "Previous"}</button>
						<span>{active + 1} / {JOURNEY_STAGES.length}</span>
						<button type="button" onClick={() => setActive((value) => Math.min(JOURNEY_STAGES.length - 1, value + 1))} disabled={active === JOURNEY_STAGES.length - 1}>{language === "es" ? "Siguiente" : "Next"} →</button>
					</div>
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
				<div className="stack-editor">
					<div className="editor-titlebar"><span><i /><i /><i /></span><strong>andres@afaya: ~/portfolio</strong></div>
					<div className="editor-tabs" role="tablist" aria-label={language === "es" ? "Áreas de experiencia" : "Experience areas"}>
						{copy.groups.map((group, index) => (
							<button key={group.id} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={active === index ? "active" : ""}>
								<span>{group.index}</span>{group.file}
							</button>
						))}
					</div>
					<div className="source-code" aria-hidden="true">
						<div><span>01</span><code><b>const</b> developer = {"{"}</code></div>
						<div><span>02</span><code>&nbsp;&nbsp;focus: <em>"{selected.title}"</em>,</code></div>
						<div><span>03</span><code>&nbsp;&nbsp;stack: [</code></div>
						{selected.skills.map((skill, index) => <div key={skill}><span>{String(index + 4).padStart(2, "0")}</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<em>"{skill}"</em>{index < selected.skills.length - 1 ? "," : ""}</code></div>)}
						<div><span>{String(selected.skills.length + 4).padStart(2, "0")}</span><code>&nbsp;&nbsp;],</code></div>
						<div><span>{String(selected.skills.length + 5).padStart(2, "0")}</span><code>&nbsp;&nbsp;learning: <b>true</b>,</code></div>
						<div><span>{String(selected.skills.length + 6).padStart(2, "0")}</span><code>{"};"}<i /></code></div>
					</div>
					<div className="editor-status"><span>main*</span><span>UTF-8</span><span>{selected.file}</span></div>
				</div>
				<div className="capability-panel" role="tabpanel" aria-live="polite">
					<div className="panel-number">/ {selected.index}</div>
					<p className="system-kicker">{language === "es" ? "ARCHIVO ACTIVO" : "ACTIVE FILE"}</p>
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
			<p>© {new Date().getFullYear()} · AFAYA.COM.CO · NEXT.JS + THREE.JS</p>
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
				<p>&gt; npm run portfolio</p>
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
