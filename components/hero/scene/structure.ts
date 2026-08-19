import { mulberry32 } from "./math";

export type StructureNode = { x: number; y: number; z: number; layer: number };

export type Structure = {
	/** xyz + layer index (0..3), one vec4 per particle. Layer -1 marks ambient dust. */
	targets: Float32Array;
	nodes: StructureNode[];
};

/** Bottom to top: infrastructure holds up backend, backend holds up frontend, AI orbits above. */
const LAYERS = [
	{ y: -1.62, radius: 2.05, nodes: 10 },
	{ y: -0.54, radius: 1.78, nodes: 12 },
	{ y: 0.54, radius: 1.58, nodes: 11 },
	{ y: 1.62, radius: 1.1, nodes: 7 },
] as const;

function buildNodes(random: () => number): StructureNode[] {
	const nodes: StructureNode[] = [];
	LAYERS.forEach((layer, layerIndex) => {
		const phase = layerIndex * 0.42;
		for (let i = 0; i < layer.nodes; i += 1) {
			const angle = phase + (i / layer.nodes) * Math.PI * 2;
			const radius = layer.radius * (0.86 + random() * 0.28);
			nodes.push({
				x: Math.cos(angle) * radius,
				y: layer.y + (random() - 0.5) * 0.18,
				z: Math.sin(angle) * radius * 0.72,
				layer: layerIndex,
			});
		}
	});
	return nodes;
}

function buildEdges(nodes: StructureNode[], random: () => number): [number, number][] {
	const edges: [number, number][] = [];
	const byLayer = LAYERS.map((_, layerIndex) =>
		nodes.map((node, index) => ({ node, index })).filter((entry) => entry.node.layer === layerIndex),
	);

	byLayer.forEach((layerNodes) => {
		// Ring: every node holds hands with its neighbour.
		layerNodes.forEach((entry, i) => {
			edges.push([entry.index, layerNodes[(i + 1) % layerNodes.length].index]);
		});
		// A couple of chords so a layer reads as a mesh, not just a circle.
		for (let i = 0; i < Math.max(2, Math.floor(layerNodes.length / 4)); i += 1) {
			const a = layerNodes[Math.floor(random() * layerNodes.length)];
			const b = layerNodes[Math.floor(random() * layerNodes.length)];
			if (a.index !== b.index) edges.push([a.index, b.index]);
		}
	});

	// Vertical wiring: each node reaches the closest node above it, plus one wildcard.
	for (let layerIndex = 0; layerIndex < byLayer.length - 1; layerIndex += 1) {
		const upper = byLayer[layerIndex + 1];
		byLayer[layerIndex].forEach((entry) => {
			let closest = upper[0];
			let bestDistance = Infinity;
			upper.forEach((candidate) => {
				const distance = Math.hypot(candidate.node.x - entry.node.x, candidate.node.z - entry.node.z);
				if (distance < bestDistance) {
					bestDistance = distance;
					closest = candidate;
				}
			});
			edges.push([entry.index, closest.index]);
			if (random() < 0.45) edges.push([entry.index, upper[Math.floor(random() * upper.length)].index]);
		});
	}

	return edges;
}

/**
 * Assigns every particle a place in the assembled system: most of them draw the edges,
 * some cluster into nodes, a few stay as ambient dust so the scene keeps depth.
 */
export function buildStructure(count: number): Structure {
	const random = mulberry32(0x1a771ce);
	const nodes = buildNodes(random);
	const edges = buildEdges(nodes, random);

	// Sample edges proportionally to their length so the wireframe density stays even.
	const cumulative = new Float32Array(edges.length);
	let totalLength = 0;
	edges.forEach(([a, b], index) => {
		totalLength += Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y, nodes[a].z - nodes[b].z);
		cumulative[index] = totalLength;
	});

	const targets = new Float32Array(count * 4);
	const edgeShare = Math.floor(count * 0.68);
	const nodeShare = Math.floor(count * 0.22);

	for (let i = 0; i < count; i += 1) {
		let x: number;
		let y: number;
		let z: number;
		let layer: number;

		if (i < edgeShare) {
			const target = ((i + random()) / edgeShare) * totalLength;
			let low = 0;
			let high = edges.length - 1;
			while (low < high) {
				const mid = (low + high) >> 1;
				if (cumulative[mid] < target) low = mid + 1;
				else high = mid;
			}
			const [aIndex, bIndex] = edges[low];
			const a = nodes[aIndex];
			const b = nodes[bIndex];
			const t = random();
			const spread = 0.016 + Math.sin(t * Math.PI) * 0.03;
			x = a.x + (b.x - a.x) * t + (random() - 0.5) * spread;
			y = a.y + (b.y - a.y) * t + (random() - 0.5) * spread;
			z = a.z + (b.z - a.z) * t + (random() - 0.5) * spread;
			layer = t < 0.5 ? a.layer : b.layer;
		} else if (i < edgeShare + nodeShare) {
			const node = nodes[Math.floor(random() * nodes.length)];
			const radius = 0.035 + Math.pow(random(), 2.2) * 0.075;
			const theta = random() * Math.PI * 2;
			const phi = Math.acos(2 * random() - 1);
			x = node.x + Math.sin(phi) * Math.cos(theta) * radius;
			y = node.y + Math.cos(phi) * radius;
			z = node.z + Math.sin(phi) * Math.sin(theta) * radius;
			layer = node.layer;
		} else {
			const radius = 2.6 + random() * 3.4;
			const theta = random() * Math.PI * 2;
			const phi = Math.acos(2 * random() - 1);
			x = Math.sin(phi) * Math.cos(theta) * radius;
			y = Math.cos(phi) * radius * 0.7;
			z = Math.sin(phi) * Math.sin(theta) * radius;
			layer = -1;
		}

		targets[i * 4] = x;
		targets[i * 4 + 1] = y;
		targets[i * 4 + 2] = z;
		targets[i * 4 + 3] = layer;
	}

	return { targets, nodes };
}
