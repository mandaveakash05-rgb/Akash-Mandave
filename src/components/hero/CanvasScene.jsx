// src/components/hero/CanvasScene.jsx
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars, Sphere, MeshDistortMaterial } from "@react-three/drei";

export default function CanvasScene() {
  const mesh = useRef();

  // Slight mouse‑driven rotation – cheap, no heavy physics
  useFrame((state) => {
    const { mouse } = state;
    if (mesh.current) {
      mesh.current.rotation.y = mouse.x * 0.3;
      mesh.current.rotation.x = mouse.y * 0.3;
    }
  });

  return (
    <>
      {/* Starfield background – lightweight */}
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade />

      {/* Abstract AI‑inspired orb */}
      <Sphere args={[1, 64, 64]} ref={mesh} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00E6A9"
          distort={0.3}
          speed={2}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </>
  );
}
