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
	/** Use a logo component instead of a screenshot */
	logo?: "whatsper" | "notiauto" | "edge-tts";
	/** Tech stack tags */
	tags: string[];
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
		tags: ["JavaScript", "GPT-4", "WhatsApp Bot"],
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
		tags: ["JavaScript", "Games", "WhatsApp Bot"],
	},
];
