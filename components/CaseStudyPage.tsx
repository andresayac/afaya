import Head from "next/head";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { CASE_STUDIES, getCaseStudy } from "../data/caseStudies";
import { GitHub, LinkedIn } from "./images";
import { ProjectMark } from "./ProjectMark";

export function CaseStudyPage({ slug }: { slug: string }) {
	const { language } = useLanguage();
	const { actualTheme, setTheme } = useTheme();
	const study = getCaseStudy(slug);
	if (!study) return null;

	const isSpanish = language === "es";
	const prefix = isSpanish ? "" : "/en";
	const canonical = `https://afaya.com.co${prefix}/projects/${study.slug}/`;
	const title = `${study.name} — ${study.headline[language]} | Andres Aya`;
	const description = study.intro[language];
	const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
	const next = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];
	const labels = isSpanish ? {
		back: "Volver al portafolio",
		open: "Abrir producto",
		repo: "Explorar repositorio",
		problem: "El problema",
		response: "La respuesta",
		flow: "El sistema, de extremo a extremo",
		principles: "Principios visibles en el producto",
		evidence: "Evidencia verificable",
		stack: "Capacidades conectadas",
		next: "Siguiente sistema",
		contact: "Hablar sobre un sistema",
	} : {
		back: "Back to portfolio",
		open: "Open product",
		repo: "Explore repository",
		problem: "The problem",
		response: "The response",
		flow: "The system, end to end",
		principles: "Principles visible in the product",
		evidence: "Verifiable evidence",
		stack: "Connected capabilities",
		next: "Next system",
		contact: "Discuss a system",
	};
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: study.name,
		description,
		url: study.href,
		creator: { "@type": "Person", name: "Andres Aya", url: "https://afaya.com.co" },
		applicationCategory: study.category[language],
		operatingSystem: "Web",
	};

	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} />
				<meta name="robots" content="index, follow, max-image-preview:large" />
				<meta name="theme-color" content="#06080d" />
				<link rel="canonical" href={canonical} />
				<link rel="alternate" hrefLang="es" href={`https://afaya.com.co/projects/${study.slug}/`} />
				<link rel="alternate" hrefLang="en" href={`https://afaya.com.co/en/projects/${study.slug}/`} />
				<link rel="alternate" hrefLang="x-default" href={`https://afaya.com.co/projects/${study.slug}/`} />
				<meta property="og:title" content={title} />
				<meta property="og:description" content={description} />
				<meta property="og:type" content="article" />
				<meta property="og:url" content={canonical} />
				<meta property="og:site_name" content="Andres Aya — Product Builder" />
				<meta property="og:locale" content={isSpanish ? "es_CO" : "en_US"} />
				<meta property="og:image" content="https://afaya.com.co/og.png" />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content={title} />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image" content="https://afaya.com.co/og.png" />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
			</Head>

			<a className="skip-link" href="#case-content">{isSpanish ? "Saltar al contenido" : "Skip to content"}</a>
			<div className="ambient-system" aria-hidden="true"><i /><i /><i /></div>
			<header className="case-header">
				<a className="case-brand" href={`${prefix}/`}><span>AA</span><strong>ANDRES AYA</strong></a>
				<div>
					<a href={isSpanish ? `/en/projects/${study.slug}/` : `/projects/${study.slug}/`} lang={isSpanish ? "en" : "es"} hrefLang={isSpanish ? "en" : "es"}>{isSpanish ? "EN" : "ES"}</a>
					<button type="button" onClick={() => setTheme(actualTheme === "dark" ? "light" : "dark")} aria-label={isSpanish ? "Cambiar tema" : "Toggle theme"}><span aria-hidden="true">{actualTheme === "dark" ? "☼" : "◐"}</span></button>
					<a className="case-contact" href={`${prefix}/#contact`}>{labels.contact}</a>
				</div>
			</header>

			<main className="case-main" id="case-content">
				<section className="case-hero" aria-labelledby="case-title">
					<div className="case-hero-copy">
						<a className="case-back" href={`${prefix}/#projects`}>← {labels.back}</a>
						<p className="system-kicker"><span>{study.index}</span>CASE STUDY · {study.category[language]}</p>
						<div className={`case-project-mark ${study.slug}`}><ProjectMark id={study.slug} /></div>
						<h1 id="case-title">{study.headline[language]}</h1>
						<p>{study.intro[language]}</p>
						<div className="case-actions">
							<a className="core-button primary" href={study.href} target="_blank" rel="noreferrer">{labels.open}<span aria-hidden="true">↗</span></a>
							{study.repo ? <a className="core-button secondary" href={study.repo} target="_blank" rel="noreferrer"><GitHub />{labels.repo}</a> : null}
						</div>
					</div>

					<div className="case-flow" aria-label={`${study.input[language]} → ${study.process[language]} → ${study.output[language]}`}>
						<div className="case-flow-title"><span>SIGNAL ROUTE / {study.name.toUpperCase()}</span><span><i /> VERIFIED</span></div>
						<div className="case-flow-node input"><small>01 / INPUT</small><strong>{study.input[language]}</strong></div>
						<div className="case-flow-line" aria-hidden="true"><i /></div>
						<div className={`case-flow-node core ${study.slug}`}><small>02 / SYSTEM</small><ProjectMark id={study.slug} /><strong>{study.process[language]}</strong></div>
						<div className="case-flow-line" aria-hidden="true"><i /></div>
						<div className="case-flow-node output"><small>03 / OUTCOME</small><strong>{study.output[language]}</strong></div>
					</div>
				</section>

				<section className="case-context" aria-labelledby="context-title">
					<p className="system-kicker">01 / CONTEXT</p>
					<h2 id="context-title">{isSpanish ? "Un producto comienza cuando el problema se vuelve preciso." : "A product begins when the problem becomes precise."}</h2>
					<div className="context-columns">
						<article><span>01</span><h3>{labels.problem}</h3><p>{study.problem[language]}</p></article>
						<article><span>02</span><h3>{labels.response}</h3><p>{study.response[language]}</p></article>
					</div>
				</section>

				<section className="case-principles" aria-labelledby="principles-title">
					<div className="case-section-heading"><p className="system-kicker">02 / SYSTEM LOGIC</p><h2 id="principles-title">{labels.principles}</h2></div>
					<div className="principle-grid">
						{study.principles.map((principle, index) => <article key={principle.title.es}><span>0{index + 1}</span><h3>{principle.title[language]}</h3><p>{principle.body[language]}</p></article>)}
					</div>
				</section>

				<section className="case-evidence" aria-labelledby="evidence-title">
					<div className="case-section-heading"><p className="system-kicker">03 / PROOF</p><h2 id="evidence-title">{labels.evidence}</h2></div>
					<div className="evidence-ledger">
						{study.evidence.map((item, index) => <div key={item.label.es}><span>0{index + 1}</span><small>{item.label[language]}</small><strong>{item.value[language]}</strong></div>)}
					</div>
					<div className="case-stack"><span>{labels.stack}</span><div>{study.stack.map((item) => <strong key={item}>{item}</strong>)}</div></div>
				</section>

				<section className="next-case">
					<div><p className="system-kicker">04 / NEXT</p><span>{labels.next}</span><h2>{next.name}</h2><p>{next.headline[language]}</p></div>
					<a href={`${prefix}/projects/${next.slug}/`} aria-label={`${labels.next}: ${next.name}`}><ProjectMark id={next.slug} /><span aria-hidden="true">↗</span></a>
				</section>
			</main>

			<footer className="case-footer">
				<a href={`${prefix}/`}><span>AA</span> ANDRES AYA</a>
				<div><a href="https://github.com/andresayac/" target="_blank" rel="noreferrer"><GitHub />GitHub</a><a href="https://www.linkedin.com/in/andres-aya/" target="_blank" rel="noreferrer"><LinkedIn />LinkedIn</a></div>
			</footer>
		</>
	);
}
