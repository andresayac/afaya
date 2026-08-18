import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../contexts/ThemeContext";

/**
 * Icosahedron blob that distorts and rotates slowly, reacting to the mouse.
 */
function Blob({ dark }: { dark: boolean }) {
	const mesh = useRef<THREE.Mesh>(null!);
	const mouse = useRef({ x: 0, y: 0 });

	useFrame((state, delta) => {
		const { pointer } = state;
		mouse.current.x += (pointer.x - mouse.current.x) * 0.05;
		mouse.current.y += (pointer.y - mouse.current.y) * 0.05;

		mesh.current.rotation.x += delta * 0.12;
		mesh.current.rotation.y += delta * 0.18;
		mesh.current.position.x = 2.4 + mouse.current.x * 0.35;
		mesh.current.position.y = 0.2 + mouse.current.y * 0.25;
	});

	return (
		<Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
			<mesh ref={mesh} scale={1.55}>
				<icosahedronGeometry args={[1, 64]} />
				<MeshDistortMaterial
					color={dark ? "#7928CA" : "#007CF0"}
					emissive={dark ? "#5b21b6" : "#0284c7"}
					emissiveIntensity={0.7}
					roughness={0.25}
					metalness={0.4}
					distort={0.45}
					speed={2}
					transparent
					opacity={0.9}
				/>
			</mesh>
		</Float>
	);
}

/**
 * Secondary smaller orbs orbiting the main blob.
 */
function Orbs({ dark }: { dark: boolean }) {
	const group = useRef<THREE.Group>(null!);

	useFrame((_, delta) => {
		group.current.rotation.y += delta * 0.25;
	});

	const orbs = useMemo(
		() => [
			{ pos: [4.1, 1.1, -1] as const, scale: 0.3, color: "#00DFD8" },
			{ pos: [0.9, -1.6, -0.5] as const, scale: 0.24, color: "#FF0080" },
			{ pos: [4.6, -1.3, 0.5] as const, scale: 0.18, color: "#F9CB28" },
		],
		[]
	);

	return (
		<group ref={group}>
			{orbs.map((orb, i) => (
				<Float key={i} speed={2 + i} floatIntensity={2}>
					<mesh position={orb.pos as unknown as [number, number, number]} scale={orb.scale}>
						<sphereGeometry args={[1, 32, 32]} />
						<meshStandardMaterial
							color={orb.color}
							emissive={orb.color}
							emissiveIntensity={dark ? 0.8 : 0.5}
							roughness={0.2}
							metalness={0.6}
						/>
					</mesh>
				</Float>
			))}
		</group>
	);
}

/**
 * Torus wireframe ring around the blob for extra depth.
 */
function Ring({ dark }: { dark: boolean }) {
	const mesh = useRef<THREE.Mesh>(null!);

	useFrame((_, delta) => {
		mesh.current.rotation.x += delta * 0.1;
		mesh.current.rotation.z += delta * 0.06;
	});

	return (
		<mesh ref={mesh} scale={2.3} position={[2.4, 0.2, 0]}>
			<torusGeometry args={[1, 0.012, 16, 120]} />
			<meshBasicMaterial color={dark ? "#8a63d2" : "#007CF0"} transparent opacity={0.3} />
		</mesh>
	);
}

export default function Scene3D() {
	const { actualTheme } = useTheme();
	const dark = actualTheme === "dark";

	return (
		<div className="scene3d" aria-hidden="true">
			<Canvas
				dpr={[1, 1.8]}
				camera={{ position: [0, 0, 7], fov: 45 }}
				gl={{ antialias: true, alpha: true }}
			>
				<ambientLight intensity={0.5} />
				<directionalLight position={[5, 5, 5]} intensity={1.2} />
				<pointLight position={[-5, -5, -5]} intensity={0.6} color={dark ? "#FF0080" : "#00DFD8"} />
				<Blob dark={dark} />
				<Orbs dark={dark} />
				<Ring dark={dark} />
				<Stars radius={60} depth={40} count={dark ? 2500 : 1200} factor={4} saturation={0} fade speed={0.6} />
			</Canvas>
		</div>
	);
}
