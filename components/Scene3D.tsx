import { Float, MeshDistortMaterial } from "@react-three/drei";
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
		const random = seededRandom(2026);
		const count = compact ? 95 : 220;
		const positions = new Float32Array(count * 3);

		for (let i = 0; i < count; i += 1) {
			positions[i * 3] = (random() - 0.5) * 17;
			positions[i * 3 + 1] = (random() - 0.5) * 11;
			positions[i * 3 + 2] = (random() - 0.5) * 8;
		}

		const buffer = new THREE.BufferGeometry();
		buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
		return buffer;
	}, [compact]);

	useEffect(() => () => geometry.dispose(), [geometry]);

	useFrame((_, delta) => {
		if (!reducedMotion) points.current.rotation.y += delta * 0.008;
	});

	return (
		<points ref={points} geometry={geometry}>
			<pointsMaterial
				color={dark ? "#7ddfff" : "#1668d9"}
				size={compact ? 0.025 : 0.032}
				transparent
				opacity={dark ? 0.46 : 0.26}
				sizeAttenuation
				depthWrite={false}
			/>
		</points>
	);
}

function Orbit({ radius, tilt, color, speed }: { radius: number; tilt: number; color: string; speed: number }) {
	const ring = useRef<THREE.Mesh>(null!);

	useFrame((_, delta) => {
		ring.current.rotation.z += delta * speed;
	});

	return (
		<mesh ref={ring} rotation={[tilt, 0, 0]}>
			<torusGeometry args={[radius, 0.009, 8, 150]} />
			<meshBasicMaterial color={color} transparent opacity={0.42} depthWrite={false} />
		</mesh>
	);
}

function Satellite({ position, color, scale = 1, reducedMotion }: { position: [number, number, number]; color: string; scale?: number; reducedMotion: boolean }) {
	const satellite = (
			<mesh position={position} scale={scale}>
				<sphereGeometry args={[0.1, 20, 20]} />
				<meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} roughness={0.18} />
			</mesh>
	);

	return reducedMotion ? satellite : <Float speed={2.1} rotationIntensity={0.35} floatIntensity={1.15}>{satellite}</Float>;
}

function DigitalCore({ dark, compact, reducedMotion }: { dark: boolean; compact: boolean; reducedMotion: boolean }) {
	const group = useRef<THREE.Group>(null!);
	const shell = useRef<THREE.Mesh>(null!);
	const wire = useRef<THREE.Mesh>(null!);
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
		const elapsed = state.clock.elapsedTime;
		const scroll = Math.min(motion.current.scroll, 8);
		const projectStage = THREE.MathUtils.smoothstep(scroll, 0.75, 3.3);
		const journeyStage = THREE.MathUtils.smoothstep(scroll, 4.8, 7.4);
		const targetX = compact ? 0 : 2.75 - projectStage * 0.85 + journeyStage * 0.55;
		const targetY = compact ? 1.25 - projectStage * 1.1 : 0.25 - projectStage * 0.85 + journeyStage * 0.7;
		const targetScale = compact ? 0.68 : 1 - projectStage * 0.28 + journeyStage * 0.1;

		group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 3.5, delta);
		group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 3.5, delta);
		group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, targetScale, 3.5, delta));

		if (!reducedMotion) {
			group.current.rotation.x = THREE.MathUtils.damp(
				group.current.rotation.x,
				-motion.current.pointerY * 0.12 + Math.sin(elapsed * 0.24) * 0.045,
				3,
				delta
			);
			group.current.rotation.y = THREE.MathUtils.damp(
				group.current.rotation.y,
				motion.current.pointerX * 0.15 + scroll * 0.16,
				3,
				delta
			);
			shell.current.rotation.y += delta * 0.085;
			wire.current.rotation.x -= delta * 0.05;
			wire.current.rotation.y += delta * 0.09;
		}
	});

	const primary = dark ? "#6337ff" : "#1265d8";
	const cyan = dark ? "#29e7ff" : "#007da9";
	const pink = dark ? "#ff3fa4" : "#d41268";

	return (
		<group ref={group} position={[compact ? 0 : 2.75, compact ? 1.25 : 0.25, 0]}>
			<pointLight color={cyan} intensity={dark ? 16 : 8} distance={7} position={[1.5, 1.7, 2]} />
			<pointLight color={pink} intensity={dark ? 12 : 6} distance={6} position={[-1.8, -1.1, 1]} />

			<mesh ref={shell} scale={1.16}>
				<icosahedronGeometry args={[1, 6]} />
				<MeshDistortMaterial
					color={primary}
					emissive={primary}
					emissiveIntensity={dark ? 0.72 : 0.28}
					roughness={0.2}
					metalness={0.72}
					distort={reducedMotion ? 0.18 : 0.34}
					speed={reducedMotion ? 0 : 1.25}
					transparent
					opacity={dark ? 0.88 : 0.82}
				/>
			</mesh>

			<mesh ref={wire} scale={1.42} rotation={[0.35, 0.5, 0.15]}>
				<icosahedronGeometry args={[1, 2]} />
				<meshBasicMaterial color={cyan} wireframe transparent opacity={dark ? 0.3 : 0.2} depthWrite={false} />
			</mesh>

			<mesh scale={0.43}>
				<sphereGeometry args={[1, 28, 28]} />
				<meshStandardMaterial color="#b8f7ff" emissive={cyan} emissiveIntensity={3} roughness={0.08} metalness={0.4} />
			</mesh>

			<Orbit radius={1.75} tilt={Math.PI / 2.8} color={cyan} speed={reducedMotion ? 0 : 0.035} />
			<Orbit radius={2.12} tilt={Math.PI / 1.85} color={pink} speed={reducedMotion ? 0 : -0.022} />
			<Orbit radius={2.42} tilt={Math.PI / 2.25} color={dark ? "#8c76ff" : "#3459a8"} speed={reducedMotion ? 0 : 0.016} />

			<Satellite position={[1.43, 1.05, 0.3]} color={cyan} scale={1.1} reducedMotion={reducedMotion} />
			<Satellite position={[-1.58, -0.78, 0.55]} color={pink} scale={0.82} reducedMotion={reducedMotion} />
			<Satellite position={[0.28, -2.05, -0.2]} color="#ffc95c" scale={0.65} reducedMotion={reducedMotion} />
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
				dpr={[1, 1.5]}
				camera={{ position: [0, 0, compact ? 8.2 : 7.6], fov: compact ? 52 : 44 }}
				gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
			>
				<ambientLight intensity={dark ? 0.34 : 0.72} />
				<directionalLight position={[4, 4, 5]} intensity={dark ? 2.2 : 3.4} color="#c9f7ff" />
				<ParticleField dark={dark} compact={compact} reducedMotion={reducedMotion} />
				<DigitalCore dark={dark} compact={compact} reducedMotion={reducedMotion} />
			</Canvas>
		</div>
	);
}
