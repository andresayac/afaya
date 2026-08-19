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
