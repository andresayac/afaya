import "../styles/globals.scss";
import "../styles/digital-core.scss";
import "../styles/hero-stage.scss";
import "../styles/motion.scss";
import type { AppProps } from "next/app";
import { Language, LanguageProvider } from "../contexts/LanguageContext";
import { ThemeProvider } from "../contexts/ThemeContext";

type PortfolioPageProps = { initialLanguage?: Language };

export default function App({ Component, pageProps }: AppProps<PortfolioPageProps>) {
	return (
		<ThemeProvider>
			<LanguageProvider initialLanguage={pageProps.initialLanguage}>
				<Component {...pageProps} />
			</LanguageProvider>
		</ThemeProvider>
	);
}
