import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Icosahedron, TorusKnot } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function MainBlob() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.15;
      ref.current.rotation.y += dt * 0.2;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.4, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#3b1d8f"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.8}
          distort={0.45}
          speed={2}
        />
      </Sphere>
    </Float>
  );
}

function SmallShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Icosahedron args={[0.35, 0]} position={[-2.5, 1.2, -1]}>
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.6} wireframe />
        </Icosahedron>
      </Float>
      <Float speed={1.6} rotationIntensity={1.5} floatIntensity={1.5}>
        <TorusKnot args={[0.3, 0.1, 80, 16]} position={[2.6, -1, -0.5]}>
          <meshStandardMaterial color="#a855f7" emissive="#6b21a8" emissiveIntensity={0.5} metalness={0.9} roughness={0.2} />
        </TorusKnot>
      </Float>
      <Float speed={2.4} rotationIntensity={1} floatIntensity={2.5}>
        <Sphere args={[0.18, 32, 32]} position={[2, 1.6, 0.5]}>
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={1} />
        </Sphere>
      </Float>
    </>
  );
}

export function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#a855f7" />
      <pointLight position={[-5, -3, 3]} intensity={1} color="#22d3ee" />
      <Suspense fallback={null}>
        <MainBlob />
        <SmallShapes />
      </Suspense>
    </Canvas>
  );
}
