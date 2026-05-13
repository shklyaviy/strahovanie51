"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Text } from "@react-three/drei";
import { useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Group } from "three";

function FloatingCapsules() {
  const router = useRouter();
  const rootRef = useRef<Group>(null);
  const blocks = useMemo(
    () => [
      {
        label: "ОСАГО",
        href: "/osago",
        position: [-0.2, 1.58, -0.72] as [number, number, number],
        rotation: [0.04, -0.18, -0.03] as [number, number, number],
        color: "#2563eb",
      },
      {
        label: "КАСКО",
        href: "/kasko",
        position: [0.22, 0.48, -0.56] as [number, number, number],
        rotation: [-0.03, 0.14, 0.025] as [number, number, number],
        color: "#1e40af",
      },
      {
        label: "Синяя карта",
        href: "/sinyaya-karta",
        position: [-0.16, -0.62, -0.44] as [number, number, number],
        rotation: [0.02, -0.12, -0.02] as [number, number, number],
        color: "#4f46e5",
      },
      {
        label: "Ипотека",
        href: "/ipoteka",
        position: [0.18, -1.42, -0.34] as [number, number, number],
        rotation: [-0.02, 0.16, 0.02] as [number, number, number],
        color: "#0f172a",
      },
    ],
    [],
  );

  useFrame((state) => {
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
      rootRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={rootRef} scale={[1.2, 1.2, 1.2]}>
      {blocks.map((item, index) => (
        <Float key={item.label} speed={1 + index * 0.2} rotationIntensity={0.2} floatIntensity={0.6}>
          <group
            position={item.position}
            rotation={item.rotation}
            onClick={(event) => {
              event.stopPropagation();
              router.push(item.href);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            <RoundedBox args={[2.25, 0.62, 0.34]} radius={0.24} smoothness={9}>
              <meshPhysicalMaterial
                color={item.color}
                metalness={0.55}
                roughness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.14}
              />
            </RoundedBox>
            <Text
              position={[0, 0, 0.22]}
              fontSize={0.2}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              fontWeight={700}
            >
              {item.label}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}

export function Hero3DScene() {
  return (
    <div className="h-[600px] w-full overflow-visible">
      <Canvas camera={{ position: [0, 0.08, 6.1], fov: 41 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 4]} intensity={1.25} />
        <pointLight position={[-3, 1, 2]} intensity={0.65} color="#818cf8" />
        <FloatingCapsules />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
