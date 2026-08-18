import { useLanguage } from "../contexts/LanguageContext";
import { GitHub, LinkedIn, TwitterX } from "./images";

export function Footer() {
	const { t } = useLanguage();
	const year = new Date().getFullYear();

	return (
		<footer className="footer">
			<div className="footer-inner">
				<div className="footer-brand">
					<span className="footer-logo">AA</span>
					<span className="footer-name">Andres Aya</span>
				</div>
				<div className="footer-social">
					<a href="https://github.com/andresayac/" target="_blank" rel="noreferrer" aria-label="GitHub">
						<GitHub />
					</a>
					<a href="https://www.linkedin.com/in/andres-aya/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
						<LinkedIn />
					</a>
					<a href="https://twitter.com/andresayaa" target="_blank" rel="noreferrer" aria-label="Twitter">
						<TwitterX />
					</a>
				</div>
				<p className="footer-copy">
					© {year} Andres Aya · {t("footer.madeWith")}
				</p>
			</div>
		</footer>
	);
}
