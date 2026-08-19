import Head from "next/head";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { CASE_STUDIES } from "../data/caseStudies";
import { projects } from "../data/projects";
import { GitHub } from "./images";
import { ProjectMark } from "./ProjectMark";

export function ProjectsIndexPage() {
	const { language } = useLanguage();
	const { actualTheme, setTheme } = useTheme();
	const isSpanish = language === "es";
	const prefix = isSpanish ? "" : "/en";
	const canonical = `https://afaya.com.co${prefix}/projects/`;
	const featuredIds = new Set<string>(CASE_STUDIES.map((study) => study.slug));
	const archive = projects.filter((project) => !featuredIds.has(project.id));
	const copy = isSpanish ? {
		title: "Proyectos — Andres Aya",
		description: "Selección de productos, herramientas y experimentos construidos por Andres Aya.",
		back: "Volver a mi historia",
		kicker: "ARCHIVO / PROYECTOS",
		headline: "El trabajo vive aquí. La persona, en la portada.",
		intro: "Esta es una ruta secundaria y deliberada: una selección para quien quiera profundizar en lo que he construido, sin convertir los proyectos en toda mi identidad.",
		selected: "Casos seleccionados",
		case: "Leer caso",
		open: "Abrir proyecto",
		lab: "Laboratorio y código abierto",
		labIntro: "Repositorios, experimentos y herramientas nacidos de aprender haciendo.",
		github: "Ver todos los repositorios",
		contact: "Hablemos",
	} : {
		title: "Projects — Andres Aya",
		description: "A selection of products, tools and experiments built by Andres Aya.",
		back: "Back to my story",
		kicker: "ARCHIVE / PROJECTS",
		headline: "The work lives here. The person stays on the homepage.",
		intro: "This is a deliberately secondary route: a selection for anyone who wants to go deeper into what I have built, without turning projects into my whole identity.",
		selected: "Selected cases",
		case: "Read case",
		open: "Open project",
		lab: "Lab and open source",
		labIntro: "Repositories, experiments and tools born from learning by doing.",
		github: "View all repositories",
		contact: "Let's talk",
	};

	return (
		<>
			<Head>
				<title>{copy.title}</title>
				<meta name="description" content={copy.description} />
				<meta name="robots" content="index, follow, max-image-preview:large" />
				<link rel="canonical" href={canonical} />
				<link rel="alternate" hrefLang="es" href="https://afaya.com.co/projects/" />
				<link rel="alternate" hrefLang="en" href="https://afaya.com.co/en/projects/" />
				<link rel="alternate" hrefLang="x-default" href="https://afaya.com.co/projects/" />
				<meta property="og:title" content={copy.title} />
				<meta property="og:description" content={copy.description} />
				<meta property="og:type" content="website" />
				<meta property="og:url" content={canonical} />
				<meta property="og:image" content="https://afaya.com.co/afaya-portrait.jpg" />
				<meta name="twitter:card" content="summary" />
				<meta name="twitter:title" content={copy.title} />
				<meta name="twitter:description" content={copy.description} />
				<meta name="twitter:image" content="https://afaya.com.co/afaya-portrait.jpg" />
			</Head>

			<a className="skip-link" href="#projects-content">{isSpanish ? "Saltar al contenido" : "Skip to content"}</a>
			<div className="ambient-system" aria-hidden="true"><i /><i /><i /></div>
			<header className="case-header">
				<a className="case-brand" href={`${prefix}/`}><span>AA</span><strong>ANDRES AYA</strong></a>
				<div>
					<a href={isSpanish ? "/en/projects/" : "/projects/"} lang={isSpanish ? "en" : "es"} hrefLang={isSpanish ? "en" : "es"}>{isSpanish ? "EN" : "ES"}</a>
					<button type="button" onClick={() => setTheme(actualTheme === "dark" ? "light" : "dark")} aria-label={isSpanish ? "Cambiar tema" : "Toggle theme"}><span aria-hidden="true">{actualTheme === "dark" ? "☼" : "◐"}</span></button>
					<a className="case-contact" href={`${prefix}/#contact`}>{copy.contact}</a>
				</div>
			</header>

			<main className="projects-index" id="projects-content">
				<section className="projects-index-hero">
					<a className="case-back" href={`${prefix}/`}>← {copy.back}</a>
					<p className="system-kicker">{copy.kicker}</p>
					<h1>{copy.headline}</h1>
					<p>{copy.intro}</p>
				</section>

				<section className="projects-index-selected" aria-labelledby="selected-projects-title">
					<div className="projects-index-heading"><span>01</span><h2 id="selected-projects-title">{copy.selected}</h2></div>
					<div className="projects-index-grid">
						{CASE_STUDIES.map((study) => (
							<article key={study.slug} aria-labelledby={`selected-${study.slug}`}>
								<h3 className="sr-only" id={`selected-${study.slug}`}>{study.name}</h3>
								<div className={`projects-index-mark ${study.slug}`}><ProjectMark id={study.slug} /></div>
								<p>{study.category[language]}</p>
								<strong className="projects-index-description">{study.headline[language]}</strong>
								<div><a href={`${prefix}/projects/${study.slug}/`}>{copy.case} <i aria-hidden="true">↗</i></a><a href={study.href} target="_blank" rel="noreferrer">{copy.open}</a></div>
							</article>
						))}
					</div>
				</section>

				<section className="projects-index-lab" aria-labelledby="project-lab-title">
					<div className="projects-index-heading"><span>02</span><div><h2 id="project-lab-title">{copy.lab}</h2><p>{copy.labIntro}</p></div></div>
					<div className="projects-index-list">
						{archive.map((project, index) => <a key={project.id} href={project.href} target="_blank" rel="noreferrer"><span>{String(index + 1).padStart(2, "0")}</span><strong>{project.name}</strong><small>{project.tags.slice(0, 3).join(" · ")}</small><i aria-hidden="true">↗</i></a>)}
					</div>
					<a className="ecosystem-link" href="https://github.com/andresayac?tab=repositories" target="_blank" rel="noreferrer"><GitHub />{copy.github}<span aria-hidden="true">↗</span></a>
				</section>
			</main>
		</>
	);
}
