import type { FeaturedProjectId } from "../components/ProjectMark";

type LocalizedText = { es: string; en: string };

export interface CaseStudy {
	slug: FeaturedProjectId;
	index: string;
	name: string;
	category: LocalizedText;
	headline: LocalizedText;
	intro: LocalizedText;
	problem: LocalizedText;
	response: LocalizedText;
	input: LocalizedText;
	process: LocalizedText;
	output: LocalizedText;
	principles: Array<{ title: LocalizedText; body: LocalizedText }>;
	evidence: Array<{ label: LocalizedText; value: LocalizedText }>;
	stack: string[];
	href: string;
	repo?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
	{
		slug: "whatsper",
		index: "01",
		name: "Whatsper",
		category: { es: "MENSAJERÍA / SAAS", en: "MESSAGING / SAAS" },
		headline: { es: "De un mensaje empresarial a una conversación entregada.", en: "From a business message to a delivered conversation." },
		intro: { es: "Whatsper convierte la necesidad de contactar clientes por WhatsApp en un flujo de producto claro y repetible.", en: "Whatsper turns the need to reach customers through WhatsApp into a clear, repeatable product flow." },
		problem: { es: "Cuando cada comunicación depende de una tarea manual, el canal pierde continuidad y resulta difícil convertirlo en una operación sostenible.", en: "When every communication depends on a manual task, the channel loses continuity and becomes difficult to operate sustainably." },
		response: { es: "Una plataforma enfocada en organizar el envío de mensajes empresariales y mantener el contacto con clientes dentro del canal que ya utilizan.", en: "A platform focused on organizing business messaging and maintaining customer contact inside the channel they already use." },
		input: { es: "Mensaje + destinatarios", en: "Message + recipients" },
		process: { es: "Orquestación de mensajería", en: "Messaging orchestration" },
		output: { es: "Conversación en WhatsApp", en: "WhatsApp conversation" },
		principles: [
			{ title: { es: "Canal cercano", en: "Familiar channel" }, body: { es: "El producto trabaja donde la conversación ya ocurre, reduciendo fricción para empresas y clientes.", en: "The product works where the conversation already happens, reducing friction for businesses and customers." } },
			{ title: { es: "Flujo repetible", en: "Repeatable flow" }, body: { es: "La acción deja de depender de pasos improvisados y se convierte en una operación que puede repetirse.", en: "The action no longer depends on improvised steps and becomes an operation that can be repeated." } },
			{ title: { es: "Producto completo", en: "Complete product" }, body: { es: "La interfaz, la lógica de mensajería y las integraciones se entienden como un solo sistema.", en: "The interface, messaging logic and integrations are treated as one system." } },
		],
		evidence: [
			{ label: { es: "Estado", en: "Status" }, value: { es: "Producto web publicado", en: "Live web product" } },
			{ label: { es: "Señal principal", en: "Primary signal" }, value: { es: "Mensajería empresarial", en: "Business messaging" } },
			{ label: { es: "Resultado observable", en: "Observable outcome" }, value: { es: "Contacto con clientes por WhatsApp", en: "Customer contact through WhatsApp" } },
		],
		stack: ["TypeScript", "WhatsApp", "SaaS", "Web Product", "Automation"],
		href: "https://whatsper.co",
	},
	{
		slug: "notiauto",
		index: "02",
		name: "NotiAuto",
		category: { es: "MONITOREO / AUTOMATIZACIÓN", en: "MONITORING / AUTOMATION" },
		headline: { es: "De una obligación invisible a una alerta a tiempo.", en: "From an invisible obligation to a timely alert." },
		intro: { es: "NotiAuto transforma vencimientos de tránsito y seguros en señales que pueden monitorearse y notificarse.", en: "NotiAuto turns traffic and insurance deadlines into signals that can be monitored and notified." },
		problem: { es: "Las obligaciones existen, pero su información está dispersa y las personas suelen recordarlas cuando el vencimiento o la sanción ya es un problema.", en: "Obligations exist, but their information is scattered and people often remember them only when a deadline or fine has already become a problem." },
		response: { es: "Un sistema que observa información relevante y envía recordatorios por correo o WhatsApp para volver visible lo que normalmente se olvida.", en: "A system that monitors relevant information and sends email or WhatsApp reminders to make normally forgotten deadlines visible." },
		input: { es: "Datos de una obligación", en: "Obligation data" },
		process: { es: "Monitoreo + reglas", en: "Monitoring + rules" },
		output: { es: "Alerta por email o WhatsApp", en: "Email or WhatsApp alert" },
		principles: [
			{ title: { es: "Visibilidad anticipada", en: "Early visibility" }, body: { es: "El valor aparece antes del problema: cuando todavía hay tiempo para actuar.", en: "The value appears before the problem, while there is still time to act." } },
			{ title: { es: "Automatizar vigilancia", en: "Automate monitoring" }, body: { es: "El sistema asume una tarea repetitiva que una persona no debería ejecutar manualmente cada día.", en: "The system takes on a repetitive task that a person should not have to perform manually every day." } },
			{ title: { es: "Notificación útil", en: "Useful notification" }, body: { es: "La salida se entrega en canales capaces de producir una acción, no en un panel que exige ser revisado.", en: "The output is delivered through channels that can prompt action, not a dashboard that must be checked." } },
		],
		evidence: [
			{ label: { es: "Estado", en: "Status" }, value: { es: "Sistema web publicado", en: "Live web system" } },
			{ label: { es: "Señal principal", en: "Primary signal" }, value: { es: "Vencimientos y obligaciones", en: "Deadlines and obligations" } },
			{ label: { es: "Resultado observable", en: "Observable outcome" }, value: { es: "Notificación multicanal", en: "Multi-channel notification" } },
		],
		stack: ["Python", "Scraping", "Monitoring", "Email", "WhatsApp", "Automation"],
		href: "https://notiauto.co",
	},
	{
		slug: "edge-tts",
		index: "03",
		name: "Edge TTS",
		category: { es: "VOZ / OPEN SOURCE", en: "VOICE / OPEN SOURCE" },
		headline: { es: "De texto y una voz a audio listo para usar.", en: "From text and a voice to audio ready to use." },
		intro: { es: "Edge TTS encapsula la complejidad del servicio de voz de Microsoft Edge detrás de una interfaz directa para Node y Bun.", en: "Edge TTS wraps the complexity of Microsoft Edge's voice service behind a direct interface for Node and Bun." },
		problem: { es: "Generar voz desde un proyecto JavaScript puede exigir credenciales, integraciones extensas o una API incómoda para una tarea sencilla.", en: "Generating speech from a JavaScript project can require credentials, extensive integrations or an awkward API for a simple task." },
		response: { es: "Un paquete open source que permite seleccionar una voz, enviar texto y obtener audio sin exigir una API key.", en: "An open-source package that lets developers select a voice, send text and obtain audio without requiring an API key." },
		input: { es: "Texto + voz", en: "Text + voice" },
		process: { es: "Cliente TTS para Node/Bun", en: "TTS client for Node/Bun" },
		output: { es: "Audio generado", en: "Generated audio" },
		principles: [
			{ title: { es: "Interfaz pequeña", en: "Small interface" }, body: { es: "La complejidad se queda dentro de la librería; la persona que la usa trabaja con conceptos directos.", en: "Complexity stays inside the library while the developer works with direct concepts." } },
			{ title: { es: "Compatibilidad práctica", en: "Practical compatibility" }, body: { es: "El paquete contempla Node y Bun para encajar en más de un entorno JavaScript moderno.", en: "The package supports Node and Bun to fit more than one modern JavaScript runtime." } },
			{ title: { es: "Conocimiento compartido", en: "Shared knowledge" }, body: { es: "El código, los problemas y la evolución permanecen visibles en un repositorio público.", en: "The code, issues and evolution remain visible in a public repository." } },
		],
		evidence: [
			{ label: { es: "Estado", en: "Status" }, value: { es: "Proyecto open source activo", en: "Active open-source project" } },
			{ label: { es: "Señal principal", en: "Primary signal" }, value: { es: "Texto y configuración de voz", en: "Text and voice configuration" } },
			{ label: { es: "Resultado observable", en: "Observable outcome" }, value: { es: "Audio desde Node o Bun", en: "Audio from Node or Bun" } },
		],
		stack: ["TypeScript", "Node.js", "Bun", "TTS", "SSML", "Open Source"],
		href: "https://github.com/andresayac/edge-tts",
		repo: "https://github.com/andresayac/edge-tts",
	},
];

export function getCaseStudy(slug: string) {
	return CASE_STUDIES.find((study) => study.slug === slug);
}
