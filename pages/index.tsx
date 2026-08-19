import type { GetStaticProps } from "next";
import Head from "next/head";
import { DigitalExperience } from "../components/DigitalExperience";
import { Language, useLanguage } from "../contexts/LanguageContext";

export default function Home() {
	const { language } = useLanguage();
	const isSpanish = language === "es";
	const canonical = isSpanish ? "https://afaya.com.co/" : "https://afaya.com.co/en/";
	const title = isSpanish
		? "Andres Aya — Ingeniero de software en Bogotá"
		: "Andres Aya — Software Engineer in Bogotá";
	const description = isSpanish
		? "Portafolio personal de Andres Aya, ingeniero de software en Bogotá. Una historia de curiosidad, criterio visual, ingeniería, sistemas e inteligencia artificial."
		: "The personal portfolio of Andres Aya, a software engineer in Bogotá. A story of curiosity, visual judgment, engineering, systems and artificial intelligence.";
	const locale = isSpanish ? "es_CO" : "en_US";
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Andres Aya",
		url: canonical,
		image: "https://afaya.com.co/afaya.jpg",
		jobTitle: isSpanish ? "Ingeniero de software" : "Software Engineer",
		description,
		homeLocation: { "@type": "Place", name: "Bogotá, Colombia" },
		knowsAbout: ["TypeScript", "Node.js", "React", "Python", "WhatsApp automation", "Artificial Intelligence", "Text to Speech"],
		sameAs: [
			"https://github.com/andresayac",
			"https://www.linkedin.com/in/andres-aya/",
			"https://twitter.com/andresayaa",
		],
	};

	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} />
				<meta name="robots" content="index, follow, max-image-preview:large" />
				<meta name="theme-color" content="#06080d" />
				<link rel="canonical" href={canonical} />
				<link rel="alternate" hrefLang="es" href="https://afaya.com.co/" />
				<link rel="alternate" hrefLang="en" href="https://afaya.com.co/en/" />
				<link rel="alternate" hrefLang="x-default" href="https://afaya.com.co/" />

				<meta property="og:title" content={title} />
				<meta property="og:description" content={description} />
				<meta property="og:type" content="profile" />
				<meta property="og:url" content={canonical} />
				<meta property="og:site_name" content="Andres Aya — Software Engineer" />
				<meta property="og:locale" content={locale} />
				<meta property="og:image" content="https://afaya.com.co/afaya.jpg" />
				<meta property="og:image:width" content="640" />
				<meta property="og:image:height" content="640" />
				<meta property="og:image:alt" content={isSpanish ? "Retrato de Andres Aya" : "Portrait of Andres Aya"} />

				<meta name="twitter:card" content="summary" />
				<meta name="twitter:title" content={title} />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image" content="https://afaya.com.co/afaya.jpg" />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
			</Head>
			<DigitalExperience />
		</>
	);
}

export const getStaticProps: GetStaticProps<{ initialLanguage: Language }> = async () => ({
	props: { initialLanguage: "es" },
});
