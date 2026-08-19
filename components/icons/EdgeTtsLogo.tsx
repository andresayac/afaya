import React from "react";

/** Original Edge TTS mark: source-code brackets framing a voice waveform. */
export const EdgeTtsLogo: React.FC<{ className?: string }> = ({ className }) => (
	<svg
		aria-label="Edge TTS"
		className={className}
		fill="none"
		preserveAspectRatio="xMidYMid meet"
		role="img"
		viewBox="0 0 670 180"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title>Edge TTS</title>
		<g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9">
			<path d="M55 55 26 90l29 35" />
			<path d="m143 55 29 35-29 35" />
		</g>
		<g fill="currentColor">
			<rect className="edge-tts-wave edge-tts-wave--1" height="28" rx="4.5" width="9" x="72" y="76" />
			<rect className="edge-tts-wave edge-tts-wave--2" height="58" rx="4.5" width="9" x="87" y="61" />
			<rect className="edge-tts-wave edge-tts-wave--3" height="90" rx="4.5" width="9" x="102" y="45" />
			<rect className="edge-tts-wave edge-tts-wave--4" height="46" rx="4.5" width="9" x="117" y="67" />
			<text
				fontFamily="Inter, Arial, Helvetica, sans-serif"
				fontSize="68"
				fontWeight="800"
				letterSpacing="-2"
				x="205"
				y="115"
			>
				EDGE
			</text>
			<text
				fontFamily="Inter, Arial, Helvetica, sans-serif"
				fontSize="68"
				fontWeight="300"
				letterSpacing="7"
				opacity="0.78"
				x="417"
				y="115"
			>
				TTS
			</text>
		</g>
	</svg>
);
