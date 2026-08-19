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
		<g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11">
			<path d="M54 49 21 90l33 41" />
			<path d="m132 49 33 41-33 41" />
		</g>
		<g fill="currentColor">
			<rect className="edge-tts-wave edge-tts-wave--1" height="30" rx="5" width="10" x="70" y="75" />
			<rect className="edge-tts-wave edge-tts-wave--2" height="62" rx="5" width="10" x="87" y="59" />
			<rect className="edge-tts-wave edge-tts-wave--3" height="92" rx="5" width="10" x="104" y="44" />
			<rect className="edge-tts-wave edge-tts-wave--4" height="48" rx="5" width="10" x="121" y="66" />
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
