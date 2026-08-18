import Head from "next/head";
import { About } from "../components/about";
import { Hero } from "../components/hero";
import { Projects } from "../components/projects";
import { Contact } from "../components/contact";
import { Skills } from "../components/skills";
import { Stats } from "../components/stats";
import { Marquee } from "../components/marquee";
import { Footer } from "../components/footer";
import { TopControls } from "../components/TopControls";

import { GitHub, LinkedIn, TwitterX } from "../components/images";
import { useLanguage } from "../contexts/LanguageContext";

export default function Home() {
	const { t } = useLanguage();
	
	return (
		<>
			<Head>
				<title>Andres Aya</title>
				<meta name="description" content={t('meta.description')} />
			</Head>
			<TopControls />
			<div className="main">
				<div className="links">
					<a href="https://github.com/andresayac/" target="_blank" rel="noreferrer" aria-label="GitHub">
						<GitHub />
					</a>
					<a className="linkedin" href="https://www.linkedin.com/in/andres-aya/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
						<LinkedIn />
					</a>
					<a className="twitterX" href="https://twitter.com/andresayaa" target="_blank" rel="noreferrer" aria-label="Twitter">
						<TwitterX />
					</a>
				</div>

				<div className="content">
					<Hero />
					<Marquee />
					<Stats />
					<Projects />
					<About />
					<Skills />
					<Contact />
					<Footer />
				</div>
				<div className="mail"></div>
			</div>
		</>
	);
}
