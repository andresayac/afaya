const ITEMS = [
	"TypeScript",
	"Python",
	"PHP",
	"Node.js",
	"React",
	"Next.js",
	"Vue",
	"Laravel",
	"Flask",
	"Docker",
	"Kubernetes",
	"LLMs",
	"WhatsApp API",
	"TTS",
	"MySQL",
	"TailwindCSS",
];

/**
 * Infinite tech marquee strip. The list is duplicated so the
 * -50% translate loop is seamless.
 */
export function Marquee() {
	return (
		<div className="marquee" aria-hidden="true">
			<div className="marquee-track">
				{[...ITEMS, ...ITEMS].map((item, i) => (
					<span key={`${item}-${i}`} className="marquee-item">
						{item}
						<span className="sep">✦</span>
					</span>
				))}
			</div>
		</div>
	);
}
