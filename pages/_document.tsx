import NextDocument, { DocumentContext, DocumentInitialProps, Head, Html, Main, NextScript } from "next/document";

type PortfolioDocumentProps = DocumentInitialProps & { lang: "es" | "en" };

export default function Document({ lang }: PortfolioDocumentProps) {
	return (
		<Html lang={lang}>
			<Head>
				<meta name="theme-color" content="#06080d" />
				<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
				<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2" />
				<link rel="shortcut icon" href="/favicon.ico?v=2" />
				<link rel="manifest" href="/site.webmanifest?v=2" />
				<link rel="preload" crossOrigin="anonymous" type="font/woff2" as="font" href="/fonts/inter-v12-latin-900.woff2" />
				<link rel="preload" crossOrigin="anonymous" type="font/woff2" as="font" href="/fonts/inter-v12-latin-600.woff2" />
				<link rel="preload" crossOrigin="anonymous" type="font/woff2" as="font" href="/fonts/inter-v12-latin-regular.woff2" />
				<script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;document.querySelector('meta[name="theme-color"]').setAttribute('content',t==='dark'?'#06080d':'#f5f2ea')})();` }} />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}

Document.getInitialProps = async (context: DocumentContext): Promise<PortfolioDocumentProps> => {
	const initialProps = await NextDocument.getInitialProps(context);
	return { ...initialProps, lang: context.pathname.startsWith("/en") ? "en" : "es" };
};
