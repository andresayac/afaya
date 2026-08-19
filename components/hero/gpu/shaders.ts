/**
 * WGSL for the hero scene. Three stages:
 *   1. SIMULATION_WGSL — moves every particle between portrait, swarm and structure.
 *   2. POINTS_WGSL     — draws each particle as a soft additive sprite.
 *   3. post chain      — bright pass, separable blur, composite with background + tonemap.
 */

const PALETTE = /* wgsl */ `
const C_CYAN    = vec3<f32>(0.004, 0.776, 0.945);
const C_BLUE    = vec3<f32>(0.008, 0.647, 0.855);
const C_DEEP    = vec3<f32>(0.031, 0.392, 0.608);
const C_NAVY    = vec3<f32>(0.031, 0.161, 0.325);
const C_MAGENTA = vec3<f32>(0.898, 0.129, 0.400);
const C_WINE    = vec3<f32>(0.635, 0.110, 0.333);
const C_BG      = vec3<f32>(0.012, 0.012, 0.086);
`;

const SHARED_TYPES = /* wgsl */ `
struct Uniforms {
	viewProj : mat4x4<f32>,
	resolution : vec2<f32>,
	pointer : vec2<f32>,
	time : f32,
	progress : f32,
	dt : f32,
	pointScale : f32,
	exposure : f32,
	bloomStrength : f32,
	reveal : f32,
	intro : f32,
};

struct Particle {
	position : vec3<f32>,
	size : f32,
	velocity : vec3<f32>,
	seed : f32,
	color : vec3<f32>,
	glow : f32,
};

struct Source {
	portrait : vec4<f32>,
	structure : vec4<f32>,
	tint : vec4<f32>,
};
`;

export const SIMULATION_WGSL = /* wgsl */ `
${SHARED_TYPES}
${PALETTE}

@group(0) @binding(0) var<uniform> u : Uniforms;
@group(0) @binding(1) var<storage, read_write> particles : array<Particle>;
@group(0) @binding(2) var<storage, read> sources : array<Source>;

fn hash13(p : vec3<f32>) -> f32 {
	var q = fract(p * vec3<f32>(0.1031, 0.1030, 0.0973));
	q += vec3<f32>(dot(q, q.yxz + 33.33));
	return fract((q.x + q.y) * q.z);
}

fn noise13(p : vec3<f32>) -> f32 {
	let i = floor(p);
	let f = fract(p);
	let w = f * f * (3.0 - 2.0 * f);
	let n000 = hash13(i);
	let n100 = hash13(i + vec3<f32>(1.0, 0.0, 0.0));
	let n010 = hash13(i + vec3<f32>(0.0, 1.0, 0.0));
	let n110 = hash13(i + vec3<f32>(1.0, 1.0, 0.0));
	let n001 = hash13(i + vec3<f32>(0.0, 0.0, 1.0));
	let n101 = hash13(i + vec3<f32>(1.0, 0.0, 1.0));
	let n011 = hash13(i + vec3<f32>(0.0, 1.0, 1.0));
	let n111 = hash13(i + vec3<f32>(1.0, 1.0, 1.0));
	let x00 = mix(n000, n100, w.x);
	let x10 = mix(n010, n110, w.x);
	let x01 = mix(n001, n101, w.x);
	let x11 = mix(n011, n111, w.x);
	return mix(mix(x00, x10, w.y), mix(x01, x11, w.y), w.z) * 2.0 - 1.0;
}

fn potential(p : vec3<f32>) -> vec3<f32> {
	return vec3<f32>(
		noise13(p),
		noise13(p + vec3<f32>(17.3, 5.1, 9.7)),
		noise13(p - vec3<f32>(9.1, 13.7, 2.3)),
	);
}

/** Divergence-free flow: particles swirl instead of drifting into clumps. */
fn curlNoise(p : vec3<f32>) -> vec3<f32> {
	let e = 0.42;
	let px0 = potential(p - vec3<f32>(e, 0.0, 0.0));
	let px1 = potential(p + vec3<f32>(e, 0.0, 0.0));
	let py0 = potential(p - vec3<f32>(0.0, e, 0.0));
	let py1 = potential(p + vec3<f32>(0.0, e, 0.0));
	let pz0 = potential(p - vec3<f32>(0.0, 0.0, e));
	let pz1 = potential(p + vec3<f32>(0.0, 0.0, e));
	return vec3<f32>(
		(py1.z - py0.z) - (pz1.y - pz0.y),
		(pz1.x - pz0.x) - (px1.z - px0.z),
		(px1.y - px0.y) - (py1.x - py0.x),
	) / (2.0 * e);
}

/** Bottom to top: systems, backend, frontend, AI. Ambient dust stays navy. */
fn layerColor(layer : f32) -> vec3<f32> {
	if (layer < -0.5) { return C_NAVY * 1.35; }
	if (layer < 0.5) { return vec3<f32>(0.055, 0.451, 0.870); }
	if (layer < 1.5) { return C_BLUE; }
	if (layer < 2.5) { return C_CYAN; }
	return C_MAGENTA * 1.15;
}

@compute @workgroup_size(128)
fn main(@builtin(global_invocation_id) gid : vec3<u32>) {
	let index = gid.x;
	if (index >= arrayLength(&particles)) { return; }

	var p = particles[index];
	let src = sources[index];
	let dt = min(u.dt, 0.033);

	// Each particle starts its journey slightly later than the last: the change
	// travels through the cloud as a wave instead of snapping all at once.
	let stagger = fract(p.seed * 7.13) * 0.17;
	let progress = clamp((clamp(u.progress, 0.0, 1.0) - stagger) / (1.0 - 0.17), 0.0, 1.0);
	let disperse = smoothstep(0.34, 0.64, progress);
	let assemble = smoothstep(0.62, 0.95, progress);
	let chaos = disperse * (1.0 - assemble);

	// Phase 1: the portrait, breathing, nudged by the pointer.
	let breath = sin(u.time * 0.9 + p.seed * 24.0) * 0.018;
	var portrait = src.portrait.xyz + vec3<f32>(0.0, 0.0, breath);
	portrait += vec3<f32>(u.pointer * 0.14, 0.0) * (0.3 + src.portrait.w);

	// Phase 2: a slow rotating swarm that keeps a memory of the portrait's height.
	let angle = u.time * 0.22 + p.seed * 6.2831853;
	let shell = 1.5 + fract(p.seed * 3.77) * 2.7;
	let swarm = vec3<f32>(
		cos(angle) * shell,
		src.portrait.y * 1.35 + sin(angle * 0.7 + p.seed * 3.0) * 0.75,
		sin(angle) * shell * 0.8,
	);

	var destination = mix(portrait, swarm, disperse);
	destination = mix(destination, src.structure.xyz, assemble);

	// The first seconds after load are a soft landing: a weak spring lets the cloud
	// drift into the face slowly enough to watch it happen.
	let stiffness = (mix(6.5, 15.0, assemble) + 5.0 * (1.0 - disperse)) * mix(0.2, 1.0, u.intro);
	var velocity = p.velocity + (destination - p.position) * stiffness * dt;
	velocity += curlNoise(p.position * 0.4 + vec3<f32>(0.0, 0.0, u.time * 0.13)) * (chaos * 8.5 + 0.35) * dt;
	velocity *= exp(-mix(3.2, 5.6, assemble) * dt);

	p.velocity = velocity;
	p.position = p.position + velocity * dt;

	// Colour: photo light → neon sides → the colour of the layer it belongs to.
	let side = mix(C_CYAN, C_MAGENTA, smoothstep(-0.9, 0.9, src.portrait.x));
	var color = src.tint.rgb;
	color = mix(color, side * 1.25, disperse * 0.9);
	color = mix(color, layerColor(src.structure.w), assemble * 0.92);
	if (src.structure.w < -0.5) { color = mix(color, C_NAVY * 1.6, assemble * 0.8); }

	let ambient = select(1.0, 0.45, src.structure.w < -0.5);
	p.color = color;
	p.size = src.tint.w * mix(1.0, 0.86, assemble) * mix(1.0, 1.22, chaos) * ambient;
	p.glow = u.reveal * mix(1.0, 1.35, chaos) * mix(1.0, 1.15, assemble) * ambient;

	particles[index] = p;
}
`;

export const POINTS_WGSL = /* wgsl */ `
${SHARED_TYPES}

@group(0) @binding(0) var<uniform> u : Uniforms;
@group(0) @binding(1) var<storage, read> particles : array<Particle>;

struct VertexOut {
	@builtin(position) clip : vec4<f32>,
	@location(0) offset : vec2<f32>,
	@location(1) color : vec3<f32>,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex : u32, @builtin(instance_index) instance : u32) -> VertexOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(-1.0, -1.0), vec2<f32>(1.0, -1.0), vec2<f32>(-1.0, 1.0),
		vec2<f32>(-1.0, 1.0), vec2<f32>(1.0, -1.0), vec2<f32>(1.0, 1.0),
	);
	let p = particles[instance];
	var out : VertexOut;
	let clip = u.viewProj * vec4<f32>(p.position, 1.0);
	if (clip.w <= 0.0) {
		out.clip = vec4<f32>(0.0, 0.0, 2.0, 1.0);
		out.offset = vec2<f32>(0.0);
		out.color = vec3<f32>(0.0);
		return out;
	}

	let corner = corners[vertexIndex];
	let sizePixels = max(u.pointScale * p.size, 0.85);
	let offset = corner * sizePixels / u.resolution * 2.0 * clip.w;
	out.clip = vec4<f32>(clip.xy + offset, clip.z, clip.w);
	out.offset = corner;
	out.color = p.color * p.glow;
	return out;
}

@fragment
fn fragmentMain(in : VertexOut) -> @location(0) vec4<f32> {
	let d2 = dot(in.offset, in.offset);
	if (d2 > 1.0) { discard; }
	// Gaussian falloff plus a tight core: reads as a glowing mote, not a disc.
	let falloff = exp(-4.2 * d2) * 0.55 + exp(-16.0 * d2) * 0.75;
	return vec4<f32>(in.color * falloff, falloff);
}
`;

const FULLSCREEN_VERTEX = /* wgsl */ `
struct FullscreenOut {
	@builtin(position) clip : vec4<f32>,
	@location(0) uv : vec2<f32>,
};

@vertex
fn vertexMain(@builtin(vertex_index) vertexIndex : u32) -> FullscreenOut {
	var positions = array<vec2<f32>, 3>(
		vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0),
	);
	let position = positions[vertexIndex];
	var out : FullscreenOut;
	out.clip = vec4<f32>(position, 0.0, 1.0);
	out.uv = vec2<f32>((position.x + 1.0) * 0.5, 1.0 - (position.y + 1.0) * 0.5);
	return out;
}
`;

export const BRIGHT_WGSL = /* wgsl */ `
${FULLSCREEN_VERTEX}

@group(0) @binding(0) var samp : sampler;
@group(0) @binding(1) var sceneTexture : texture_2d<f32>;

@fragment
fn fragmentMain(in : FullscreenOut) -> @location(0) vec4<f32> {
	let color = textureSample(sceneTexture, samp, in.uv).rgb;
	let luminance = dot(color, vec3<f32>(0.2126, 0.7152, 0.0722));
	let contribution = max(luminance - 0.62, 0.0) / max(luminance, 0.0001);
	return vec4<f32>(color * contribution, 1.0);
}
`;

export const BLUR_WGSL = /* wgsl */ `
${FULLSCREEN_VERTEX}

struct BlurParams {
	step : vec2<f32>,
	pad : vec2<f32>,
};

@group(0) @binding(0) var samp : sampler;
@group(0) @binding(1) var sourceTexture : texture_2d<f32>;
@group(0) @binding(2) var<uniform> params : BlurParams;

@fragment
fn fragmentMain(in : FullscreenOut) -> @location(0) vec4<f32> {
	var weights = array<f32, 5>(0.2270270, 0.1945946, 0.1216216, 0.0540541, 0.0162162);
	var color = textureSample(sourceTexture, samp, in.uv).rgb * weights[0];
	for (var i = 1; i < 5; i++) {
		let offset = params.step * f32(i) * 1.4;
		color += textureSample(sourceTexture, samp, in.uv + offset).rgb * weights[i];
		color += textureSample(sourceTexture, samp, in.uv - offset).rgb * weights[i];
	}
	return vec4<f32>(color, 1.0);
}
`;

export const COMPOSITE_WGSL = /* wgsl */ `
${FULLSCREEN_VERTEX}
${PALETTE}

struct CompositeParams {
	resolution : vec2<f32>,
	pad : vec2<f32>,
	time : f32,
	progress : f32,
	exposure : f32,
	bloomStrength : f32,
};

@group(0) @binding(0) var samp : sampler;
@group(0) @binding(1) var sceneTexture : texture_2d<f32>;
@group(0) @binding(2) var bloomTexture : texture_2d<f32>;
@group(0) @binding(3) var<uniform> params : CompositeParams;

fn glowSpot(uv : vec2<f32>, center : vec2<f32>, aspect : f32, radius : f32) -> f32 {
	let delta = (uv - center) * vec2<f32>(aspect, 1.0);
	return exp(-dot(delta, delta) / radius);
}

fn tonemap(x : vec3<f32>) -> vec3<f32> {
	// Narkowicz ACES approximation: keeps neon from clipping to flat white.
	let a = 2.51;
	let b = 0.03;
	let c = 2.43;
	let d = 0.59;
	let e = 0.14;
	return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3<f32>(0.0), vec3<f32>(1.0));
}

fn hash12(p : vec2<f32>) -> f32 {
	var p3 = fract(vec3<f32>(p.xyx) * 0.1031);
	p3 += vec3<f32>(dot(p3, p3.yzx + 33.33));
	return fract((p3.x + p3.y) * p3.z);
}

@fragment
fn fragmentMain(in : FullscreenOut) -> @location(0) vec4<f32> {
	let aspect = params.resolution.x / max(params.resolution.y, 1.0);
	let uv = in.uv;

	// Two studio lights, same as the photograph: cyan left, magenta right.
	let drift = sin(params.time * 0.18) * 0.02;
	var background = C_BG;
	background += C_CYAN * 0.115 * glowSpot(uv, vec2<f32>(0.16 + drift, 0.34), aspect, 0.36);
	background += C_MAGENTA * 0.105 * glowSpot(uv, vec2<f32>(0.87 - drift, 0.62), aspect, 0.34);
	background += C_NAVY * 0.28 * glowSpot(uv, vec2<f32>(0.5, 0.5 + drift), aspect, 0.9);
	background += C_WINE * 0.05 * glowSpot(uv, vec2<f32>(0.62, 1.05), aspect, 0.5);
	background *= mix(1.0, 0.82, params.progress);

	let scene = textureSample(sceneTexture, samp, uv).rgb;
	let bloom = textureSample(bloomTexture, samp, uv).rgb;
	var color = background + scene * params.exposure + bloom * params.bloomStrength;

	// Vignette and film grain. The palette is authored in display space and the swap
	// chain is a plain unorm format, so no gamma encode here — it would wash the scene out.
	let centered = (uv - 0.5) * vec2<f32>(aspect, 1.0);
	color *= 1.0 - 0.42 * dot(centered, centered);
	color = tonemap(color);
	color += (hash12(uv * params.resolution + params.time) - 0.5) * 0.012;
	return vec4<f32>(max(color, vec3<f32>(0.0)), 1.0);
}
`;
