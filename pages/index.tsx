import Head from "next/head";
import { DigitalExperience } from "../components/DigitalExperience";
import { useLanguage } from "../contexts/LanguageContext";

export default function Home() {
	const { language } = useLanguage();
	const description = language === "es"
		? "Andres Aya — Ingeniero de software y creador de productos digitales, automatizaciones e inteligencia artificial."
		: "Andres Aya — Software engineer building digital products, automations and artificial intelligence.";

	return (
		<>
			<Head>
				<title>Andres Aya — Software Engineer & Product Builder</title>
				<meta name="description" content={description} />
				<meta name="theme-color" content="#050509" />
				<meta property="og:title" content="Andres Aya — Software Engineer & Fullstack Developer" />
				<meta property="og:description" content={description} />
				<meta property="og:type" content="website" />
				<meta property="og:url" content="https://afaya.com.co" />
				<meta property="og:image" content="https://afaya.com.co/og-code.png" />
				<meta property="og:image:alt" content="Andres Aya — Software Engineer and Fullstack Developer" />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:image" content="https://afaya.com.co/og-code.png" />
			</Head>
			<DigitalExperience />
		</>
	);
}
