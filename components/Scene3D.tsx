import { Edges } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "../contexts/ThemeContext";

type MotionState = {
	pointerX: number;
	pointerY: number;
	scroll: number;
};

function seededRandom(seed: number) {
	let value = seed;
	return () => {
		value = (value * 16807) % 2147483647;
		return (value - 1) / 2147483646;
	};
}

function ParticleField({ dark, compact, reducedMotion }: { dark: boolean; compact: boolean; reducedMotion: boolean }) {
	const points = useRef<THREE.Points>(null!);
	const geometry = useMemo(() => {
		const random = seededRandom(2013);
		const count = compact ? 70 : 150;
		const positions = new Float32Array(count * 3);

		for (let i = 0; i < count; i += 1) {
			positions[i * 3] = (random() - 0.5) * 18;
			positions[i * 3 + 1] = (random() - 0.5) * 11;
			positions[i * 3 + 2] = (random() - 0.5) * 8;
		}

		const buffer = new THREE.BufferGeometry();
		buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
		return buffer;
	}, [compact]);

	useEffect(() => () => geometry.dispose(), [geometry]);

	useFrame((_, delta) => {
		if (!reducedMotion) points.current.rotation.y += delta * 0.006;
	});

	return (
		<points ref={points} geometry={geometry}>
			<pointsMaterial
				color={dark ? "#63d9ff" : "#176ac0"}
				size={compact ? 0.022 : 0.028}
				transparent
				opacity={dark ? 0.35 : 0.2}
				sizeAttenuation
				depthWrite={false}
			/>
		</points>
	);
}

function CodeLine({ x, y, width, color, opacity = 0.9 }: { x: number; y: number; width: number; color: string; opacity?: number }) {
	return (
		<mesh position={[x + width / 2, y, 0.085]}>
			<boxGeometry args={[width, 0.055, 0.024]} />
			<meshBasicMaterial color={color} transparent opacity={opacity} />
		</mesh>
	);
}

function Cursor({ position, color, reducedMotion }: { position: [number, number, number]; color: string; reducedMotion: boolean }) {
	const material = useRef<THREE.MeshBasicMaterial>(null!);

	useFrame(({ clock }) => {
		material.current.opacity = reducedMotion ? 0.9 : 0.25 + Math.abs(Math.sin(clock.elapsedTime * 3.2)) * 0.75;
	});

	return (
		<mesh position={position}>
			<boxGeometry args={[0.025, 0.16, 0.028]} />
			<meshBasicMaterial ref={material} color={color} transparent opacity={0.9} />
		</mesh>
	);
}

function CodePanel({
	dark,
	position,
	rotation,
	scale = 1,
	accent,
	reducedMotion,
	variant = "editor",
}: {
	dark: boolean;
	position: [number, number, number];
	rotation: [number, number, number];
	scale?: number;
	accent: string;
	reducedMotion: boolean;
	variant?: "editor" | "terminal";
}) {
	const panel = useRef<THREE.Group>(null!);
	const lineColor = dark ? "#8b93a8" : "#546078";
	const violet = dark ? "#9d7cff" : "#7040d4";
	const pink = dark ? "#ff5ba8" : "#ca226a";
	const green = dark ? "#4be6ac" : "#008f6b";
	const lines = variant === "editor"
		? [
			{ x: -1.1, y: 0.64, w: 0.7, c: violet },
			{ x: -0.34, y: 0.64, w: 1.05, c: lineColor },
			{ x: -0.86, y: 0.39, w: 0.52, c: accent },
			{ x: -0.26, y: 0.39, w: 1.32, c: lineColor },
			{ x: -0.86, y: 0.14, w: 0.82, c: pink },
			{ x: 0.04, y: 0.14, w: 0.74, c: lineColor },
			{ x: -0.86, y: -0.11, w: 0.4, c: green },
			{ x: -0.38, y: -0.11, w: 1.58, c: lineColor },
			{ x: -0.86, y: -0.36, w: 1.16, c: accent },
			{ x: 0.38, y: -0.36, w: 0.62, c: lineColor },
			{ x: -1.1, y: -0.61, w: 0.86, c: violet },
		]
		: [
			{ x: -1.18, y: 0.44, w: 0.18, c: green },
			{ x: -0.92, y: 0.44, w: 1.48, c: lineColor },
			{ x: -1.18, y: 0.14, w: 0.18, c: green },
			{ x: -0.92, y: 0.14, w: 1.86, c: accent },
			{ x: -1.18, y: -0.16, w: 0.18, c: green },
			{ x: -0.92, y: -0.16, w: 1.18, c: lineColor },
			{ x: -1.18, y: -0.46, w: 0.18, c: green },
			{ x: -0.92, y: -0.46, w: 1.62, c: lineColor },
		];

	useFrame(({ clock }) => {
		if (!reducedMotion) panel.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.45 + position[2]) * 0.035;
	});

	return (
		<group ref={panel} position={position} rotation={rotation} scale={scale}>
			<mesh>
				<boxGeometry args={[3.35, 2.18, 0.09]} />
				<meshPhysicalMaterial
					color={dark ? "#070913" : "#eef3fb"}
					roughness={0.22}
					metalness={0.48}
					transparent
					opacity={dark ? 0.9 : 0.94}
				/>
				<Edges color={accent} transparent opacity={dark ? 0.46 : 0.3} />
			</mesh>

			<mesh position={[0, 0.86, 0.064]}>
				<boxGeometry args={[3.22, 0.34, 0.025]} />
				<meshBasicMaterial color={dark ? "#111522" : "#dfe7f4"} />
			</mesh>

			{["#ff5f57", "#febc2e", "#28c840"].map((color, index) => (
				<mesh key={color} position={[-1.38 + index * 0.18, 0.86, 0.085]}>
					<sphereGeometry args={[0.045, 14, 14]} />
					<meshBasicMaterial color={color} />
				</mesh>
			))}

			{variant === "editor" && (
				<>
					<mesh position={[-1.35, -0.12, 0.07]}>
						<boxGeometry args={[0.02, 1.48, 0.02]} />
						<meshBasicMaterial color={accent} transparent opacity={0.45} />
					</mesh>
					{[0.48, 0.12, -0.24, -0.6].map((y, index) => (
						<mesh key={y} position={[-1.35, y, 0.085]}>
							<sphereGeometry args={[0.05, 14, 14]} />
							<meshBasicMaterial color={index === 2 ? pink : accent} />
						</mesh>
					))}
				</>
			)}

			{lines.map((line, index) => (
				<CodeLine key={`${line.y}-${index}`} x={line.x} y={line.y} width={line.w} color={line.c} opacity={index % 3 === 0 ? 1 : 0.72} />
			))}
			<Cursor position={[variant === "editor" ? -0.16 : 0.8, variant === "editor" ? -0.61 : -0.46, 0.09]} color={accent} reducedMotion={reducedMotion} />
		</group>
	);
}

function CodeWorkspace({ dark, compact, reducedMotion }: { dark: boolean; compact: boolean; reducedMotion: boolean }) {
	const group = useRef<THREE.Group>(null!);
	const motion = useRef<MotionState>({ pointerX: 0, pointerY: 0, scroll: 0 });

	useEffect(() => {
		const updatePointer = (event: PointerEvent) => {
			motion.current.pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
			motion.current.pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
		};
		const updateScroll = () => {
			motion.current.scroll = window.scrollY / Math.max(window.innerHeight, 1);
		};

		window.addEventListener("pointermove", updatePointer, { passive: true });
		window.addEventListener("scroll", updateScroll, { passive: true });
		updateScroll();
		return () => {
			window.removeEventListener("pointermove", updatePointer);
			window.removeEventListener("scroll", updateScroll);
		};
	}, []);

	useFrame((state, delta) => {
		const scroll = Math.min(motion.current.scroll, 9);
		const projectStage = THREE.MathUtils.smoothstep(scroll, 0.7, 3.4);
		const historyStage = THREE.MathUtils.smoothstep(scroll, 4.2, 7.6);
		const targetX = compact ? 0 : 2.55 - projectStage * 0.7 + historyStage * 0.4;
		const targetY = compact ? 1.2 - projectStage * 0.7 : 0.2 - projectStage * 0.7 + historyStage * 0.55;
		const targetScale = compact ? 0.68 : 1 - projectStage * 0.22 + historyStage * 0.06;

		group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 3.2, delta);
		group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 3.2, delta);
		group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, targetScale, 3.2, delta));

		if (!reducedMotion) {
			group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -motion.current.pointerY * 0.08, 3, delta);
			group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, motion.current.pointerX * 0.11 + scroll * 0.025, 3, delta);
			group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.012;
		}
	});

	const cyan = dark ? "#31ddff" : "#087cac";
	const violet = dark ? "#8f72ff" : "#6540cc";
	const green = dark ? "#45e8ad" : "#008c69";

	return (
		<group ref={group} position={[compact ? 0 : 2.55, compact ? 1.2 : 0.2, 0]}>
			<pointLight color={cyan} intensity={dark ? 10 : 5} distance={8} position={[2.2, 2.2, 3]} />
			<pointLight color={violet} intensity={dark ? 8 : 4} distance={7} position={[-2, -1.4, 2]} />
			<CodePanel dark={dark} position={[0, 0, 0.5]} rotation={[-0.05, -0.12, 0.025]} accent={cyan} reducedMotion={reducedMotion} />
			<CodePanel dark={dark} position={[0.72, 0.62, -0.88]} rotation={[0.06, -0.34, -0.035]} scale={0.82} accent={violet} reducedMotion={reducedMotion} />
			<CodePanel dark={dark} position={[-0.58, -0.8, -0.45]} rotation={[-0.08, 0.24, 0.04]} scale={0.72} accent={green} reducedMotion={reducedMotion} variant="terminal" />
		</group>
	);
}

export default function Scene3D() {
	const { actualTheme } = useTheme();
	const [compact, setCompact] = useState(false);
	const [reducedMotion, setReducedMotion] = useState(false);

	useEffect(() => {
		const update = () => setCompact(window.innerWidth < 820);
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		const updateMotion = () => setReducedMotion(motionQuery.matches);
		update();
		updateMotion();
		window.addEventListener("resize", update, { passive: true });
		motionQuery.addEventListener("change", updateMotion);
		return () => {
			window.removeEventListener("resize", update);
			motionQuery.removeEventListener("change", updateMotion);
		};
	}, []);

	const dark = actualTheme === "dark";

	return (
		<div className="world-canvas" aria-hidden="true">
			<Canvas
				dpr={[1, 1.45]}
				camera={{ position: [0, 0, compact ? 8.4 : 7.8], fov: compact ? 52 : 44 }}
				gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
			>
				<ambientLight intensity={dark ? 0.48 : 0.92} />
				<directionalLight position={[4, 5, 6]} intensity={dark ? 2 : 3.4} color="#d5f7ff" />
				<ParticleField dark={dark} compact={compact} reducedMotion={reducedMotion} />
				<CodeWorkspace dark={dark} compact={compact} reducedMotion={reducedMotion} />
			</Canvas>
		</div>
	);
}
