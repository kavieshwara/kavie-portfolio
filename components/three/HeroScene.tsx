"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Mouse-reactive wireframe icosahedron wrapped in drei <Float>.
 * Sits inside the hero only — kept cheap (low geom detail, no shadows).
 */
function FloatingCore() {
  const mesh = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current || !mesh.current) return;
    // Slow continuous rotation
    mesh.current.rotation.x += delta * 0.15;
    mesh.current.rotation.y += delta * 0.2;

    // Subtle reaction to mouse position
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.4,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.3,
      0.04
    );
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
        {/* Outer wireframe shell */}
        <Icosahedron args={[1.5, 1]} ref={mesh}>
          <meshBasicMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.45}
          />
        </Icosahedron>

        {/* Inner glowing core */}
        <Icosahedron args={[1.05, 0]}>
          <meshBasicMaterial
            color="#7c3aed"
            wireframe
            transparent
            opacity={0.55}
          />
        </Icosahedron>

        {/* Solid faint core */}
        <Icosahedron args={[0.7, 0]}>
          <meshStandardMaterial
            color="#0a0a0a"
            emissive="#00f0ff"
            emissiveIntensity={0.25}
            roughness={0.4}
            metalness={0.6}
          />
        </Icosahedron>
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={2} color="#00f0ff" />
        <pointLight position={[-4, -2, -4]} intensity={1.5} color="#7c3aed" />
      </Float>
    </group>
  );
}

/** Star/particle field that drifts slowly. */
function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 1400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute in a sphere shell
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
      ref.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#9bd8ff"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <ParticleField />
        <FloatingCore />
      </Suspense>
    </Canvas>
  );
}
