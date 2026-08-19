import { lookAt, mulberry32, multiply, perspective } from "./math";
import { samplePortrait } from "./portrait";
import { BLUR_WGSL, BRIGHT_WGSL, COMPOSITE_WGSL, POINTS_WGSL, SIMULATION_WGSL } from "./shaders";
import { buildStructure } from "./structure";

export type HeroRendererOptions = {
	canvas: HTMLCanvasElement;
	portraitUrl: string;
	particleCount: number;
	/** Called if the GPU goes away after a successful start, so the UI can fall back. */
	onDeviceLost?: () => void;
};

export type HeroRenderer = {
	setProgress: (progress: number) => void;
	setPointer: (x: number, y: number) => void;
	start: () => void;
	stop: () => void;
	destroy: () => void;
};

const PORTRAIT_PLANE = 3.4;
const FLOATS_PER_SOURCE = 12;
const FLOATS_PER_PARTICLE = 12;
const UNIFORM_FLOATS = 28;
const WORKGROUP_SIZE = 128;

export function isWebGpuAvailable(): boolean {
	return typeof navigator !== "undefined" && "gpu" in navigator;
}

/** portrait + structure + tint, interleaved into the read-only source buffer. */
function buildSourceData(count: number, portraitPoints: Float32Array, portraitColors: Float32Array, structureTargets: Float32Array) {
	const data = new Float32Array(count * FLOATS_PER_SOURCE);
	for (let i = 0; i < count; i += 1) {
		const source = i * FLOATS_PER_SOURCE;
		data.set(portraitPoints.subarray(i * 4, i * 4 + 4), source);
		data.set(structureTargets.subarray(i * 4, i * 4 + 4), source + 4);
		data.set(portraitColors.subarray(i * 4, i * 4 + 4), source + 8);
	}
	return data;
}

/** Particles are born scattered and fall into the portrait, so the load itself is an assembly. */
function buildParticleData(count: number, portraitPoints: Float32Array, portraitColors: Float32Array) {
	const data = new Float32Array(count * FLOATS_PER_PARTICLE);
	const random = mulberry32(0xc0ffee);
	for (let i = 0; i < count; i += 1) {
		const particle = i * FLOATS_PER_PARTICLE;
		const scatter = 1.9 + random() * 3.1;
		const theta = random() * Math.PI * 2;
		const phi = Math.acos(2 * random() - 1);
		data[particle] = portraitPoints[i * 4] + Math.sin(phi) * Math.cos(theta) * scatter;
		data[particle + 1] = portraitPoints[i * 4 + 1] + Math.cos(phi) * scatter;
		data[particle + 2] = portraitPoints[i * 4 + 2] + Math.sin(phi) * Math.sin(theta) * scatter;
		data[particle + 3] = portraitColors[i * 4 + 3];
		data[particle + 7] = random(); // seed: drives stagger, swarm orbit and jitter
		data[particle + 8] = portraitColors[i * 4];
		data[particle + 9] = portraitColors[i * 4 + 1];
		data[particle + 10] = portraitColors[i * 4 + 2];
		data[particle + 11] = 0;
	}
	return data;
}

/**
 * Some Windows setups (hybrid graphics, remote sessions, embedded webviews) hand back
 * null for a high-performance adapter but happily give a default one, so ask three ways
 * before giving up. A software adapter still counts — it just gets fewer particles.
 */
async function requestAnyAdapter(): Promise<GPUAdapter | null> {
	return (
		(await navigator.gpu.requestAdapter()) ??
		(await navigator.gpu.requestAdapter({ powerPreference: "high-performance" })) ??
		(await navigator.gpu.requestAdapter({ forceFallbackAdapter: true }))
	);
}

function isSoftwareAdapter(adapter: GPUAdapter): boolean {
	const info = adapter.info as (GPUAdapterInfo & { isFallbackAdapter?: boolean }) | undefined;
	return info?.isFallbackAdapter ?? false;
}

export async function createHeroRenderer(options: HeroRendererOptions): Promise<HeroRenderer> {
	const { canvas, portraitUrl, onDeviceLost } = options;
	if (!isWebGpuAvailable()) throw new Error("WebGPU unavailable");

	const adapter = await requestAnyAdapter();
	if (!adapter) {
		throw new Error(
			"No WebGPU adapter. The browser exposes navigator.gpu but no GPU is reachable — " +
				"usually hardware acceleration is off, or this is an embedded webview. Check chrome://gpu.",
		);
	}
	// A software adapter would crawl at full density.
	const particleCount = isSoftwareAdapter(adapter) ? Math.min(options.particleCount, 24_000) : options.particleCount;
	const device = await adapter.requestDevice();
	const context = canvas.getContext("webgpu");
	if (!context) throw new Error("No WebGPU context");

	const canvasFormat = navigator.gpu.getPreferredCanvasFormat();
	context.configure({ device, format: canvasFormat, alphaMode: "opaque" });

	// Building 160k particles is a few hundred milliseconds of arithmetic. Yield between
	// stages so the browser can paint the page instead of freezing on load.
	const yieldToBrowser = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

	const portrait = await samplePortrait(portraitUrl, particleCount, PORTRAIT_PLANE);
	await yieldToBrowser();
	const structure = buildStructure(particleCount);
	await yieldToBrowser();

	const sourceData = buildSourceData(particleCount, portrait.points, portrait.colors, structure.targets);
	const sourceBuffer = device.createBuffer({ size: sourceData.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
	device.queue.writeBuffer(sourceBuffer, 0, sourceData);

	await yieldToBrowser();
	const particleData = buildParticleData(particleCount, portrait.points, portrait.colors);
	const particleBuffer = device.createBuffer({ size: particleData.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
	device.queue.writeBuffer(particleBuffer, 0, particleData);

	const uniformValues = new Float32Array(UNIFORM_FLOATS);
	const uniformBuffer = device.createBuffer({ size: uniformValues.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });

	const compositeValues = new Float32Array(8);
	const compositeBuffer = device.createBuffer({ size: compositeValues.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });

	const blurHorizontalBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
	const blurVerticalBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });

	/** Shader errors are silent by default; in development we want them loud. */
	const createShader = (code: string, label: string) => {
		const shader = device.createShaderModule({ code, label });
		if (process.env.NODE_ENV !== "production") {
			void shader.getCompilationInfo().then((info) => {
				info.messages.forEach((message) => {
					if (message.type === "error") console.error(`[${label}] ${message.lineNum}:${message.linePos} ${message.message}`);
				});
			});
		}
		return shader;
	};

	const simulationPipeline = device.createComputePipeline({
		layout: "auto",
		compute: { module: createShader(SIMULATION_WGSL, "hero-simulation"), entryPoint: "main" },
	});

	const pointsModule = createShader(POINTS_WGSL, "hero-points");
	const pointsPipeline = device.createRenderPipeline({
		layout: "auto",
		vertex: { module: pointsModule, entryPoint: "vertexMain" },
		fragment: {
			module: pointsModule,
			entryPoint: "fragmentMain",
			targets: [
				{
					format: "rgba16float",
					blend: {
						color: { srcFactor: "one", dstFactor: "one", operation: "add" },
						alpha: { srcFactor: "one", dstFactor: "one", operation: "add" },
					},
				},
			],
		},
		primitive: { topology: "triangle-list" },
	});

	const postPipeline = (code: string, format: GPUTextureFormat, label: string) => {
		const shader = createShader(code, label);
		return device.createRenderPipeline({
			layout: "auto",
			vertex: { module: shader, entryPoint: "vertexMain" },
			fragment: { module: shader, entryPoint: "fragmentMain", targets: [{ format }] },
			primitive: { topology: "triangle-list" },
		});
	};

	const brightPipeline = postPipeline(BRIGHT_WGSL, "rgba16float", "hero-bright");
	const blurPipeline = postPipeline(BLUR_WGSL, "rgba16float", "hero-blur");
	const compositePipeline = postPipeline(COMPOSITE_WGSL, canvasFormat, "hero-composite");

	const sampler = device.createSampler({ magFilter: "linear", minFilter: "linear", addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });

	const simulationBindGroup = device.createBindGroup({
		layout: simulationPipeline.getBindGroupLayout(0),
		entries: [
			{ binding: 0, resource: { buffer: uniformBuffer } },
			{ binding: 1, resource: { buffer: particleBuffer } },
			{ binding: 2, resource: { buffer: sourceBuffer } },
		],
	});

	const pointsBindGroup = device.createBindGroup({
		layout: pointsPipeline.getBindGroupLayout(0),
		entries: [
			{ binding: 0, resource: { buffer: uniformBuffer } },
			{ binding: 1, resource: { buffer: particleBuffer } },
		],
	});

	let sceneTexture: GPUTexture | null = null;
	let bloomTextureA: GPUTexture | null = null;
	let bloomTextureB: GPUTexture | null = null;
	let brightBindGroup: GPUBindGroup | null = null;
	let blurHorizontalBindGroup: GPUBindGroup | null = null;
	let blurVerticalBindGroup: GPUBindGroup | null = null;
	let compositeBindGroup: GPUBindGroup | null = null;
	let width = 0;
	let height = 0;

	const allocateTargets = () => {
		const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
		const nextWidth = Math.max(1, Math.round(canvas.clientWidth * dpr));
		const nextHeight = Math.max(1, Math.round(canvas.clientHeight * dpr));
		if (nextWidth === width && nextHeight === height) return;

		width = nextWidth;
		height = nextHeight;
		canvas.width = width;
		canvas.height = height;

		sceneTexture?.destroy();
		bloomTextureA?.destroy();
		bloomTextureB?.destroy();

		const bloomWidth = Math.max(1, width >> 1);
		const bloomHeight = Math.max(1, height >> 1);
		const usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
		sceneTexture = device.createTexture({ size: [width, height], format: "rgba16float", usage });
		bloomTextureA = device.createTexture({ size: [bloomWidth, bloomHeight], format: "rgba16float", usage });
		bloomTextureB = device.createTexture({ size: [bloomWidth, bloomHeight], format: "rgba16float", usage });

		brightBindGroup = device.createBindGroup({
			layout: brightPipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: sampler },
				{ binding: 1, resource: sceneTexture.createView() },
			],
		});
		blurHorizontalBindGroup = device.createBindGroup({
			layout: blurPipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: sampler },
				{ binding: 1, resource: bloomTextureA.createView() },
				{ binding: 2, resource: { buffer: blurHorizontalBuffer } },
			],
		});
		blurVerticalBindGroup = device.createBindGroup({
			layout: blurPipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: sampler },
				{ binding: 1, resource: bloomTextureB.createView() },
				{ binding: 2, resource: { buffer: blurVerticalBuffer } },
			],
		});
		compositeBindGroup = device.createBindGroup({
			layout: compositePipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: sampler },
				{ binding: 1, resource: sceneTexture.createView() },
				{ binding: 2, resource: bloomTextureA.createView() },
				{ binding: 3, resource: { buffer: compositeBuffer } },
			],
		});

		device.queue.writeBuffer(blurHorizontalBuffer, 0, new Float32Array([1 / bloomWidth, 0, 0, 0]));
		device.queue.writeBuffer(blurVerticalBuffer, 0, new Float32Array([0, 1 / bloomHeight, 0, 0]));
	};

	const resizeObserver = new ResizeObserver(() => allocateTargets());
	resizeObserver.observe(canvas);
	allocateTargets();

	let progress = 0;
	let pointerX = 0;
	let pointerY = 0;
	let smoothPointerX = 0;
	let smoothPointerY = 0;
	let reveal = 0;
	let intro = 0;
	let elapsed = 0;
	let lastTime = 0;
	let frameHandle = 0;
	let running = false;
	let destroyed = false;

	device.lost.then(() => {
		if (destroyed) return;
		running = false;
		cancelAnimationFrame(frameHandle);
		onDeviceLost?.();
	});

	const frame = (now: number) => {
		if (!running || destroyed) return;
		const dt = lastTime === 0 ? 1 / 60 : Math.min((now - lastTime) / 1000, 0.05);
		lastTime = now;
		elapsed += dt;
		reveal = Math.min(1, reveal + dt / 0.8);
		intro = Math.min(1, intro + dt / 2.4);
		smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, dt * 4);
		smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, dt * 4);

		if (!sceneTexture || !bloomTextureA || !bloomTextureB || !brightBindGroup || !blurHorizontalBindGroup || !blurVerticalBindGroup || !compositeBindGroup) {
			frameHandle = requestAnimationFrame(frame);
			return;
		}

		// Camera: straight on for the portrait, pulling back and orbiting as the system builds.
		const orbit = -0.85 * progress + Math.sin(elapsed * 0.12) * 0.06 * progress;
		// Pull back hardest mid-flight, when the swarm is at its widest. Portrait-shaped
		// viewports need extra distance or the face fills the whole screen.
		const framing = width < height ? 1.32 : 1;
		const distance = (4.55 + progress * 3.1 + Math.sin(Math.PI * progress) * 1.5) * framing;
		const eyeX = Math.sin(orbit) * distance + smoothPointerX * 0.45;
		const eyeZ = Math.cos(orbit) * distance;
		const eyeY = progress * 0.5 - smoothPointerY * 0.35;
		// On wide screens the portrait sits right of centre so the copy keeps its own space;
		// once the structure assembles it recentres.
		const wide = width / height > 1.15 ? 1 : 0;
		const pan = -0.85 * wide * (1 - Math.min(1, Math.max(0, (progress - 0.3) / 0.4)));
		const view = lookAt([eyeX + pan, eyeY, eyeZ], [pan, 0, 0], [0, 1, 0]);
		const projection = perspective((45 * Math.PI) / 180, width / height, 0.1, 100);
		const viewProj = multiply(projection, view);

		uniformValues.set(viewProj, 0);
		uniformValues[16] = width;
		uniformValues[17] = height;
		uniformValues[18] = smoothPointerX;
		uniformValues[19] = smoothPointerY;
		uniformValues[20] = elapsed;
		uniformValues[21] = progress;
		uniformValues[22] = dt;
		uniformValues[23] = Math.max(1.15, (height / 900) * 2.5);
		uniformValues[24] = 0.88;
		uniformValues[25] = 0.5 + progress * 0.3;
		uniformValues[26] = reveal;
		uniformValues[27] = intro * intro * (3 - 2 * intro); // smoothstep
		device.queue.writeBuffer(uniformBuffer, 0, uniformValues);

		compositeValues[0] = width;
		compositeValues[1] = height;
		compositeValues[4] = elapsed;
		compositeValues[5] = progress;
		compositeValues[6] = 0.88;
		compositeValues[7] = 0.5 + progress * 0.3;
		device.queue.writeBuffer(compositeBuffer, 0, compositeValues);

		const encoder = device.createCommandEncoder();

		const simulation = encoder.beginComputePass();
		simulation.setPipeline(simulationPipeline);
		simulation.setBindGroup(0, simulationBindGroup);
		simulation.dispatchWorkgroups(Math.ceil(particleCount / WORKGROUP_SIZE));
		simulation.end();

		const scenePass = encoder.beginRenderPass({
			colorAttachments: [{ view: sceneTexture.createView(), clearValue: { r: 0, g: 0, b: 0, a: 0 }, loadOp: "clear", storeOp: "store" }],
		});
		scenePass.setPipeline(pointsPipeline);
		scenePass.setBindGroup(0, pointsBindGroup);
		scenePass.draw(6, particleCount);
		scenePass.end();

		const runPostPass = (pipeline: GPURenderPipeline, bindGroup: GPUBindGroup, view: GPUTextureView) => {
			const pass = encoder.beginRenderPass({
				colorAttachments: [{ view, clearValue: { r: 0, g: 0, b: 0, a: 1 }, loadOp: "clear", storeOp: "store" }],
			});
			pass.setPipeline(pipeline);
			pass.setBindGroup(0, bindGroup);
			pass.draw(3);
			pass.end();
		};

		runPostPass(brightPipeline, brightBindGroup, bloomTextureA.createView());
		runPostPass(blurPipeline, blurHorizontalBindGroup, bloomTextureB.createView());
		runPostPass(blurPipeline, blurVerticalBindGroup, bloomTextureA.createView());
		runPostPass(compositePipeline, compositeBindGroup, context.getCurrentTexture().createView());

		device.queue.submit([encoder.finish()]);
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
			sceneTexture?.destroy();
			bloomTextureA?.destroy();
			bloomTextureB?.destroy();
			particleBuffer.destroy();
			sourceBuffer.destroy();
			uniformBuffer.destroy();
			compositeBuffer.destroy();
			blurHorizontalBuffer.destroy();
			blurVerticalBuffer.destroy();
			device.destroy();
		},
	};
}
