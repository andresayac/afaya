export type HeroCopy = {
	eyebrow: string;
	line1: string;
	line2: string;
	line3: string;
	body: string;
	primary: string;
	secondary: string;
	availability: string;
	location: string;
	portraitAlt: string;
	profileLabel: string;
	profileStatus: string;
	profileRole: string;
	profileNote: string;
	stage: {
		scrollHint: string;
		assembledKicker: string;
		assembledTitle: string;
		assembledBody: string;
		/** Top to bottom, mirroring the assembled structure on screen. */
		layers: readonly string[];
	};
};

export type HeroControls = {
	setProgress: (progress: number) => void;
	setPointer: (x: number, y: number) => void;
};

/** World-space width of the portrait plane. Both renderers place particles on it. */
export const PORTRAIT_PLANE = 3.4;

export type HeroRendererOptions = {
	canvas: HTMLCanvasElement;
	portraitUrl: string;
	particleCount: number;
	/** Called if the GPU goes away after a successful start, so the UI can fall back. */
	onDeviceLost?: () => void;
};

/** Implemented by both the WebGPU renderer and the canvas 2D one. */
export type HeroRenderer = HeroControls & {
	start: () => void;
	stop: () => void;
	destroy: () => void;
};
