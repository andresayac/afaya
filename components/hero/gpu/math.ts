export type Mat4 = Float32Array;

export function identity(): Mat4 {
	const out = new Float32Array(16);
	out[0] = 1;
	out[5] = 1;
	out[10] = 1;
	out[15] = 1;
	return out;
}

export function perspective(fovY: number, aspect: number, near: number, far: number): Mat4 {
	const f = 1 / Math.tan(fovY / 2);
	const out = new Float32Array(16);
	out[0] = f / aspect;
	out[5] = f;
	out[10] = far / (near - far);
	out[11] = -1;
	out[14] = (far * near) / (near - far);
	return out;
}

export function lookAt(eye: readonly number[], center: readonly number[], up: readonly number[]): Mat4 {
	const [ex, ey, ez] = eye;
	let zx = ex - center[0];
	let zy = ey - center[1];
	let zz = ez - center[2];
	let len = Math.hypot(zx, zy, zz) || 1;
	zx /= len;
	zy /= len;
	zz /= len;

	let xx = up[1] * zz - up[2] * zy;
	let xy = up[2] * zx - up[0] * zz;
	let xz = up[0] * zy - up[1] * zx;
	len = Math.hypot(xx, xy, xz) || 1;
	xx /= len;
	xy /= len;
	xz /= len;

	const yx = zy * xz - zz * xy;
	const yy = zz * xx - zx * xz;
	const yz = zx * xy - zy * xx;

	const out = new Float32Array(16);
	out[0] = xx;
	out[1] = yx;
	out[2] = zx;
	out[4] = xy;
	out[5] = yy;
	out[6] = zy;
	out[8] = xz;
	out[9] = yz;
	out[10] = zz;
	out[12] = -(xx * ex + xy * ey + xz * ez);
	out[13] = -(yx * ex + yy * ey + yz * ez);
	out[14] = -(zx * ex + zy * ey + zz * ez);
	out[15] = 1;
	return out;
}

export function multiply(a: Mat4, b: Mat4): Mat4 {
	const out = new Float32Array(16);
	for (let column = 0; column < 4; column += 1) {
		const b0 = b[column * 4];
		const b1 = b[column * 4 + 1];
		const b2 = b[column * 4 + 2];
		const b3 = b[column * 4 + 3];
		for (let row = 0; row < 4; row += 1) {
			out[column * 4 + row] = a[row] * b0 + a[4 + row] * b1 + a[8 + row] * b2 + a[12 + row] * b3;
		}
	}
	return out;
}

/** Deterministic PRNG so the scene looks identical on every load. */
export function mulberry32(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
