import type { GetStaticProps } from "next";
import Head from "next/head";
import { DigitalExperience } from "../components/DigitalExperience";
import { Language, useLanguage } from "../contexts/LanguageContext";

export default function Home() {
	const { language } = useLanguage();
	const isSpanish = language === "es";
	const canonical = isSpanish ? "https://afaya.com.co/" : "https://afaya.com.co/en/";
	const title = isSpanish
		? "Andres Aya — Ingeniero de software y creador de productos"
		: "Andres Aya — Software Engineer & Product Builder";
	const description = isSpanish
		? "Ingeniero de software en Bogotá. Construyo productos que conversan, notifican y automatizan: WhatsApp, voz, inteligencia artificial y sistemas web."
		: "Software engineer in Bogotá building products that converse, notify and automate across WhatsApp, voice, artificial intelligence and web systems.";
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
				<meta property="og:site_name" content="Andres Aya — Product Builder" />
				<meta property="og:locale" content={locale} />
				<meta property="og:image" content="https://afaya.com.co/og.png" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
				<meta property="og:image:alt" content={isSpanish ? "Andres Aya y tres sistemas conectados: Whatsper, NotiAuto y Edge TTS" : "Andres Aya and three connected systems: Whatsper, NotiAuto and Edge TTS"} />

				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content={title} />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image" content="https://afaya.com.co/og.png" />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
			</Head>
			<DigitalExperience />
		</>
	);
}

export const getStaticProps: GetStaticProps<{ initialLanguage: Language }> = async () => ({
	props: { initialLanguage: "es" },
});
