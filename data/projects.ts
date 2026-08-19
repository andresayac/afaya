export interface Project {
	/** Unique id, also used for keys */
	id: string;
	/** Project display name */
	name: string;
	/** Short description, bilingual */
	description: { es: string; en: string };
	/** Primary link (live demo if available, otherwise repo) */
	href: string;
	/** GitHub repository link (optional) */
	repo?: string;
	/** Screenshot image path in /public (optional) */
	image?: string;
	/** Use a logo component instead of a screenshot */
	logo?: "whatsper" | "notiauto" | "edge-tts";
	/** Tech stack tags */
	tags: string[];
	/** GitHub stars (optional) */
	stars?: number;
	/** GitHub forks (optional) */
	forks?: number;
	/** Accent gradient used for the card glow/border */
	accent: string;
	/** Whether to highlight it as a flagship project */
	featured?: boolean;
}

export const projects: Project[] = [
	{
		id: "whatsper",
		name: "Whatsper",
		description: {
			es: "Plataforma para que las empresas estén en contacto con sus clientes enviando mensajes a WhatsApp.",
			en: "Platform that helps companies stay in touch with their customers by sending WhatsApp messages.",
		},
		href: "https://whatsper.co",
		logo: "whatsper",
		tags: ["TypeScript", "WhatsApp", "SaaS"],
		accent: "linear-gradient(135deg, #007CF0, #00DFD8)",
		featured: true,
	},
	{
		id: "notiauto",
		name: "NotiAuto",
		description: {
			es: "Notifica a los usuarios cuando caducan sus obligaciones de tránsito y seguros, por email o WhatsApp.",
			en: "Notifies users when their traffic and insurance obligations expire, via email or WhatsApp.",
		},
		href: "https://notiauto.co",
		logo: "notiauto",
		tags: ["Scraping", "Python", "Notifications"],
		accent: "linear-gradient(135deg, #FF4D4D, #F9CB28)",
		featured: true,
	},
	{
		id: "bot-wa-baileys",
		name: "Bot WA Baileys",
		description: {
			es: "Construye bots más dinámicos usando Baileys como base para WhatsApp. Convierte tus ideas en realidad.",
			en: "Build more dynamic bots using Baileys as a foundation for WhatsApp. Turn your ideas into reality.",
		},
		href: "https://github.com/andresayac/bot-wa-baileys",
		repo: "https://github.com/andresayac/bot-wa-baileys",
		tags: ["TypeScript", "Baileys", "WhatsApp Bot"],
		stars: 117,
		forks: 67,
		accent: "linear-gradient(135deg, #25D366, #128C7E)",
		featured: true,
	},
	{
		id: "edge-tts",
		name: "Edge TTS",
		description: {
			es: "Paquete Node/Bun para acceder al servicio text-to-speech de Microsoft Edge sin API key.",
			en: "Node/Bun package to access Microsoft Edge's text-to-speech service without an API key.",
		},
		href: "https://github.com/andresayac/edge-tts",
		repo: "https://github.com/andresayac/edge-tts",
		logo: "edge-tts",
		tags: ["TypeScript", "TTS", "npm"],
		stars: 142,
		forks: 18,
		accent: "linear-gradient(135deg, #7928CA, #FF0080)",
		featured: true,
	},
	{
		id: "flowkit",
		name: "FlowKit",
		description: {
			es: "La forma más simple de crear flujos conversacionales con IA. Define tu agente y deja que el LLM maneje la complejidad.",
			en: "The simplest way to create AI conversational flows. Define your agent and let the LLM handle the complexity.",
		},
		href: "https://github.com/andresayac/flowkit",
		repo: "https://github.com/andresayac/flowkit",
		tags: ["TypeScript", "AI", "LLM", "Agents"],
		accent: "linear-gradient(135deg, #00C6FF, #0072FF)",
	},
	{
		id: "instapick",
		name: "InstaPick",
		description: {
			es: "Elige un ganador aleatorio de cualquier post público de Instagram. Sin login, con SSR + GraphQL.",
			en: "Pick a random winner from any public Instagram post. No login required, using SSR + GraphQL.",
		},
		href: "https://github.com/andresayac/instapick",
		repo: "https://github.com/andresayac/instapick",
		tags: ["Node.js", "Express", "GraphQL", "Scraper"],
		accent: "linear-gradient(135deg, #F58529, #DD2A7B)",
	},
	{
		id: "dayax-music",
		name: "Dayax Music",
		description: {
			es: "Reproductor de música streaming conectado a YouTube Music con interfaz moderna estilo Spotify.",
			en: "Streaming music player connected to YouTube Music with a modern Spotify-style interface.",
		},
		href: "https://github.com/andresayac/dayax-music",
		repo: "https://github.com/andresayac/dayax-music",
		tags: ["Vue", "Music", "Streaming"],
		accent: "linear-gradient(135deg, #1DB954, #191414)",
	},
	{
		id: "transmi-app",
		name: "TransmiApp",
		description: {
			es: "Alternativa educativa de TransMilenio: mapa interactivo, comparación multi-ruta y horarios en tiempo real.",
			en: "Educational TransMilenio alternative: interactive map, multi-route comparison and real-time schedules.",
		},
		href: "https://github.com/andresayac/transmi-app",
		repo: "https://github.com/andresayac/transmi-app",
		tags: ["Next.js", "Mapbox", "shadcn/ui"],
		accent: "linear-gradient(135deg, #E4002B, #FF6B6B)",
	},
	{
		id: "ssml-builder",
		name: "SSML Builder",
		description: {
			es: "Librería TypeScript type-safe para construir documentos SSML con API fluida y soporte de Azure Speech.",
			en: "Type-safe TypeScript library for building SSML documents with fluent API and Azure Speech support.",
		},
		href: "https://github.com/andresayac/ssml-builder",
		repo: "https://github.com/andresayac/ssml-builder",
		tags: ["TypeScript", "TTS", "SSML", "Azure"],
		accent: "linear-gradient(135deg, #4285F4, #34A853)",
	},
	{
		id: "edge-tts-php",
		name: "Edge TTS PHP",
		description: {
			es: "Paquete PHP para acceder al servicio text-to-speech de Microsoft Edge sin necesidad de API key.",
			en: "PHP package to access Microsoft Edge's text-to-speech service without needing an API key.",
		},
		href: "https://github.com/andresayac/edge-tts-php",
		repo: "https://github.com/andresayac/edge-tts-php",
		tags: ["PHP", "TTS"],
		stars: 19,
		forks: 7,
		accent: "linear-gradient(135deg, #777BB4, #4F5B93)",
	},
	{
		id: "bot-wa-bing-ai",
		name: "ChatGPT WA Bot",
		description: {
			es: "Bot de WhatsApp impulsado por Bing y GPT-4, con inteligencia artificial conversacional sin límites.",
			en: "WhatsApp bot powered by Bing and GPT-4, with limitless conversational artificial intelligence.",
		},
		href: "https://github.com/andresayac/bot-wa-bing-ai",
		repo: "https://github.com/andresayac/bot-wa-bing-ai",
		image: "/chatgpt_bot_wa.png",
		tags: ["JavaScript", "GPT-4", "WhatsApp Bot"],
		stars: 7,
		forks: 5,
		accent: "linear-gradient(135deg, #10A37F, #1A7F64)",
	},
	{
		id: "bot-wa-games",
		name: "Chatbot Games",
		description: {
			es: "Chatbots de juegos interactivos: tres en línea, ahorcado y Akinator, directamente en WhatsApp.",
			en: "Interactive game chatbots: tic-tac-toe, hangman and Akinator, right inside WhatsApp.",
		},
		href: "https://github.com/andresayac/bot-wa-games",
		repo: "https://github.com/andresayac/bot-wa-games",
		image: "/chatbot_games.png",
		tags: ["JavaScript", "Games", "WhatsApp Bot"],
		accent: "linear-gradient(135deg, #FF6B6B, #FFA500)",
	},
];
