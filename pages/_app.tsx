import "../styles/globals.scss";
import "../styles/digital-core.scss";
import type { AppProps } from "next/app";
import { LanguageProvider } from "../contexts/LanguageContext";
import { ThemeProvider } from "../contexts/ThemeContext";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<ThemeProvider>
			<LanguageProvider>
				<Component {...pageProps} />
			</LanguageProvider>
		</ThemeProvider>
	);
}
