import { mulberry32 } from "../scene/math";
import { samplePortrait } from "../scene/portrait";
import { buildStructure } from "../scene/structure";
import { PORTRAIT_PLANE, type HeroRenderer, type HeroRendererOptions } from "../types";

/**
 * Canvas 2D twin of the WebGPU scene, for browsers without a GPU adapter: embedded
 * webviews, machines with hardware acceleration off, older phones.
 *
 * It runs the same choreography on the same data (portrait.ts and structure.ts are
 * shared) with a couple of thousand particles instead of a hundred and sixty: sparser,
 * but the story reads. Everything the shader does per particle happens here in plain JS.
 */

const STAGGER = 0.17;
const TAU = Math.PI * 2;

/** Glow sprites are pre-rendered per colour; particles pick the bucket that fits their phase. */
const PALETTE = [
	"1, 198, 241", // cyan
	"2, 165, 218", // blue
	"14, 115, 208", // deep
	"229, 33, 102", // magenta
	"162, 28, 85", // wine
	"236, 245, 255", // highlight
	"140, 216, 255", // pale cyan
	"255, 143, 184", // pale pink
	"36, 74, 128", // dim navy
];

function smoothstep(edge0: number, edge1: number, x: number) {
	const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
	return t * t * (3 - 2 * t);
}

function makeSprite(color: string, size: number) {
	const sprite = document.createElement("canvas");
	sprite.width = size;
	sprite.height = size;
	const context = sprite.getContext("2d");
	if (context) {
		const half = size / 2;
		const gradient = context.createRadialGradient(half, half, 0, half, half, half);
		gradient.addColorStop(0, `rgba(${color}, 0.95)`);
		gradient.addColorStop(0.35, `rgba(${color}, 0.4)`);
		gradient.addColorStop(1, `rgba(${color}, 0)`);
		context.fillStyle = gradient;
		context.fillRect(0, 0, size, size);
	}
	return sprite;
}

/** Nearest palette entry for an rgb triple in 0..1, so a particle keeps the photo's colour family. */
function bucketFor(r: number, g: number, b: number) {
	let best = 0;
	let bestDistance = Infinity;
	PALETTE.forEach((entry, index) => {
		const [pr, pg, pb] = entry.split(",").map((value) => Number(value) / 255);
		const distance = (pr - r) ** 2 + (pg - g) ** 2 + (pb - b) ** 2;
		if (distance < bestDistance) {
			bestDistance = distance;
			best = index;
		}
	});
	return best;
}

function structureBucket(layer: number) {
	if (layer < -0.5) return 8;
	if (layer < 0.5) return 2;
	if (layer < 1.5) return 1;
	if (layer < 2.5) return 0;
	return 3;
}

export async function createCanvasRenderer(options: HeroRendererOptions): Promise<HeroRenderer> {
	const { canvas, portraitUrl, particleCount } = options;
	const context = canvas.getContext("2d");
	if (!context) throw new Error("No 2D context");

	const portrait = await samplePortrait(portraitUrl, particleCount, PORTRAIT_PLANE);
	const structure = buildStructure(particleCount);
	const random = mulberry32(0xc0ffee);

	const positionX = new Float32Array(particleCount);
	const positionY = new Float32Array(particleCount);
	const positionZ = new Float32Array(particleCount);
	const velocityX = new Float32Array(particleCount);
	const velocityY = new Float32Array(particleCount);
	const velocityZ = new Float32Array(particleCount);
	const seeds = new Float32Array(particleCount);
	const sizes = new Float32Array(particleCount);
	const portraitBucket = new Uint8Array(particleCount);
	const sideBucket = new Uint8Array(particleCount);
	const layerBucket = new Uint8Array(particleCount);

	for (let i = 0; i < particleCount; i += 1) {
		const scatter = 1.9 + random() * 3.1;
		const theta = random() * TAU;
		const phi = Math.acos(2 * random() - 1);
		positionX[i] = portrait.points[i * 4] + Math.sin(phi) * Math.cos(theta) * scatter;
		positionY[i] = portrait.points[i * 4 + 1] + Math.cos(phi) * scatter;
		positionZ[i] = portrait.points[i * 4 + 2] + Math.sin(phi) * Math.sin(theta) * scatter;
		seeds[i] = random();
		sizes[i] = portrait.colors[i * 4 + 3];
		portraitBucket[i] = bucketFor(portrait.colors[i * 4], portrait.colors[i * 4 + 1], portrait.colors[i * 4 + 2]);
		// Cyan on the left of the portrait, magenta on the right — the photo's own lighting.
		sideBucket[i] = portrait.points[i * 4] < 0 ? 0 : 3;
		layerBucket[i] = structureBucket(structure.targets[i * 4 + 3]);
	}

	const sprites = PALETTE.map((color) => makeSprite(color, 48));

	let width = 0;
	let height = 0;
	let backdrop: CanvasGradient | null = null;

	const resize = () => {
		const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
		const nextWidth = Math.max(1, Math.round(canvas.clientWidth * dpr));
		const nextHeight = Math.max(1, Math.round(canvas.clientHeight * dpr));
		if (nextWidth === width && nextHeight === height) return;
		width = nextWidth;
		height = nextHeight;
		canvas.width = width;
		canvas.height = height;

		backdrop = context.createLinearGradient(0, 0, width, height);
		backdrop.addColorStop(0, "#040a20");
		backdrop.addColorStop(0.45, "#03051a");
		backdrop.addColorStop(1, "#0d0722");
	};

	const resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(canvas);
	resize();

	let progress = 0;
	let pointerX = 0;
	let pointerY = 0;
	let smoothPointerX = 0;
	let smoothPointerY = 0;
	let elapsed = 0;
	let intro = 0;
	let lastTime = 0;
	let frameHandle = 0;
	let running = false;
	let destroyed = false;

	const frame = (now: number) => {
		if (!running || destroyed) return;
		const dt = lastTime === 0 ? 1 / 60 : Math.min((now - lastTime) / 1000, 0.05);
		lastTime = now;
		elapsed += dt;
		intro = Math.min(1, intro + dt / 2.4);
		const introEase = intro * intro * (3 - 2 * intro);
		smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, dt * 4);
		smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, dt * 4);

		// Camera, matching the WebGPU one: front-on for the portrait, orbiting and
		// pulling back as the structure assembles.
		const framingScale = width < height ? 1.32 : 1;
		const distance = (4.55 + progress * 3.1 + Math.sin(Math.PI * progress) * 1.5) * framingScale;
		const orbit = -0.85 * progress + Math.sin(elapsed * 0.12) * 0.06 * progress;
		const wide = width / height > 1.15 ? 1 : 0;
		const pan = -0.85 * wide * (1 - smoothstep(0.3, 0.7, progress));
		const eyeHeight = progress * 0.5 - smoothPointerY * 0.35;
		const cosOrbit = Math.cos(orbit);
		const sinOrbit = Math.sin(orbit);
		const focal = height / 2 / Math.tan((45 * Math.PI) / 360);

		context.globalCompositeOperation = "source-over";
		context.globalAlpha = 1;
		if (backdrop) {
			context.fillStyle = backdrop;
			context.fillRect(0, 0, width, height);
		}
		context.globalCompositeOperation = "lighter";

		const baseSize = Math.max(9, (height / 900) * 15);

		for (let i = 0; i < particleCount; i += 1) {
			const seed = seeds[i];
			const local = Math.min(1, Math.max(0, (progress - ((seed * 7.13) % 1) * STAGGER) / (1 - STAGGER)));
			const disperse = smoothstep(0.34, 0.64, local);
			const assemble = smoothstep(0.62, 0.95, local);
			const chaos = disperse * (1 - assemble);

			const portraitX = portrait.points[i * 4] + smoothPointerX * 0.14;
			const portraitY = portrait.points[i * 4 + 1];
			const portraitZ = portrait.points[i * 4 + 2] + Math.sin(elapsed * 0.9 + seed * 24) * 0.018;

			const angle = elapsed * 0.22 + seed * TAU;
			const shell = 1.5 + ((seed * 3.77) % 1) * 2.7;
			const swarmX = Math.cos(angle) * shell;
			const swarmY = portraitY * 1.35 + Math.sin(angle * 0.7 + seed * 3) * 0.75;
			const swarmZ = Math.sin(angle) * shell * 0.8;

			let targetX = portraitX + (swarmX - portraitX) * disperse;
			let targetY = portraitY + (swarmY - portraitY) * disperse;
			let targetZ = portraitZ + (swarmZ - portraitZ) * disperse;
			targetX += (structure.targets[i * 4] - targetX) * assemble;
			targetY += (structure.targets[i * 4 + 1] - targetY) * assemble;
			targetZ += (structure.targets[i * 4 + 2] - targetZ) * assemble;

			const stiffness = (6.5 + 8.5 * assemble + 5 * (1 - disperse)) * (0.2 + 0.8 * introEase);
			const damping = Math.exp(-(3.2 + 2.4 * assemble) * dt);
			velocityX[i] = (velocityX[i] + (targetX - positionX[i]) * stiffness * dt) * damping;
			velocityY[i] = (velocityY[i] + (targetY - positionY[i]) * stiffness * dt) * damping;
			velocityZ[i] = (velocityZ[i] + (targetZ - positionZ[i]) * stiffness * dt) * damping;
			positionX[i] += velocityX[i] * dt;
			positionY[i] += velocityY[i] * dt;
			positionZ[i] += velocityZ[i] * dt;

			// Project: rotate around Y, then divide by depth.
			const relativeX = positionX[i] - pan;
			const rotatedX = relativeX * cosOrbit - positionZ[i] * sinOrbit;
			const rotatedZ = relativeX * sinOrbit + positionZ[i] * cosOrbit;
			const depth = distance - rotatedZ;
			if (depth < 0.35) continue;

			const scale = focal / depth;
			const screenX = width / 2 + rotatedX * scale;
			const screenY = height / 2 - (positionY[i] - eyeHeight) * scale;
			if (screenX < -60 || screenX > width + 60 || screenY < -60 || screenY > height + 60) continue;

			const bucket = assemble > 0.5 ? layerBucket[i] : disperse > 0.45 ? sideBucket[i] : portraitBucket[i];
			const size = baseSize * sizes[i] * (1 + 0.22 * chaos);
			context.globalAlpha = Math.min(1, 0.5 * sizes[i] * (1 + 0.35 * chaos)) * introEase;
			context.drawImage(sprites[bucket], screenX - size / 2, screenY - size / 2, size, size);
		}

		context.globalAlpha = 1;
		context.globalCompositeOperation = "source-over";
		frameHandle = requestAnimationFrame(frame);
	};

	return {
		setProgress: (value: number) => {
			progress = Math.min(1, Math.max(0, value));
		},
		setPointer: (x: number, y: number) => {
			pointerX = x;
			pointerY = y;
		},
		start: () => {
			if (running || destroyed) return;
			running = true;
			lastTime = 0;
			frameHandle = requestAnimationFrame(frame);
		},
		stop: () => {
			running = false;
			cancelAnimationFrame(frameHandle);
		},
		destroy: () => {
			destroyed = true;
			running = false;
			cancelAnimationFrame(frameHandle);
			resizeObserver.disconnect();
		},
	};
}
