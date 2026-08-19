import { mulberry32 } from "./math";

export type PortraitCloud = {
	/** xyz + luminance, one vec4 per particle */
	points: Float32Array;
	/** rgb + size multiplier, one vec4 per particle */
	colors: Float32Array;
};

const SAMPLE_SIZE = 320;

function readPixels(bitmap: ImageBitmap): Uint8ClampedArray {
	const canvas =
		typeof OffscreenCanvas === "function"
			? new OffscreenCanvas(SAMPLE_SIZE, SAMPLE_SIZE)
			: Object.assign(document.createElement("canvas"), { width: SAMPLE_SIZE, height: SAMPLE_SIZE });
	const context = (canvas as HTMLCanvasElement).getContext("2d", { willReadFrequently: true }) as
		| CanvasRenderingContext2D
		| OffscreenCanvasRenderingContext2D
		| null;
	if (!context) throw new Error("2D context unavailable");
	context.drawImage(bitmap, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	return context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
}

/**
 * Importance-samples the portrait: brighter, more saturated pixels attract more
 * particles, so the face emerges from the dust while the black background stays empty.
 */
export async function samplePortrait(url: string, count: number, planeSize: number): Promise<PortraitCloud> {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`portrait fetch failed: ${response.status}`);
	const bitmap = await createImageBitmap(await response.blob());
	const pixels = readPixels(bitmap);
	bitmap.close();

	const pixelCount = SAMPLE_SIZE * SAMPLE_SIZE;
	const weights = new Float32Array(pixelCount);
	let total = 0;
	for (let i = 0; i < pixelCount; i += 1) {
		const r = pixels[i * 4] / 255;
		const g = pixels[i * 4 + 1] / 255;
		const b = pixels[i * 4 + 2] / 255;
		const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
		const maxChannel = Math.max(r, g, b);
		const saturation = maxChannel > 0 ? (maxChannel - Math.min(r, g, b)) / maxChannel : 0;
		total += Math.pow(luminance, 1.2) + 0.45 * saturation * luminance;
		weights[i] = total;
	}

	const random = mulberry32(0x5eed10);
	const points = new Float32Array(count * 4);
	const colors = new Float32Array(count * 4);
	const half = planeSize / 2;

	for (let i = 0; i < count; i += 1) {
		// Stratified sampling keeps the coverage even instead of clumping randomly.
		const target = ((i + random()) / count) * total;
		let low = 0;
		let high = pixelCount - 1;
		while (low < high) {
			const mid = (low + high) >> 1;
			if (weights[mid] < target) low = mid + 1;
			else high = mid;
		}

		const px = low % SAMPLE_SIZE;
		const py = (low - px) / SAMPLE_SIZE;
		const r = pixels[low * 4] / 255;
		const g = pixels[low * 4 + 1] / 255;
		const b = pixels[low * 4 + 2] / 255;
		const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

		// Jitter inside the source pixel so the cloud does not look like a grid.
		const x = ((px + random()) / SAMPLE_SIZE - 0.5) * planeSize;
		const y = (0.5 - (py + random()) / SAMPLE_SIZE) * planeSize;
		const radial = Math.hypot(x / half, y / half);
		// Lit areas sit closer to the camera: the face gains a soft relief.
		const z = (luminance - 0.28) * 0.55 - radial * 0.22 + (random() - 0.5) * 0.05;

		points[i * 4] = x;
		points[i * 4 + 1] = y;
		points[i * 4 + 2] = z;
		points[i * 4 + 3] = luminance;

		// Push the photo's own cyan/magenta lighting further into neon.
		const boost = 1.18;
		colors[i * 4] = Math.min(1, r * boost);
		colors[i * 4 + 1] = Math.min(1, g * boost * 0.96);
		colors[i * 4 + 2] = Math.min(1, b * boost);
		colors[i * 4 + 3] = 0.55 + luminance * 0.9;
	}

	return { points, colors };
}
