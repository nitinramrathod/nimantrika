"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { flameVertexShader, flameFragmentShader } from "./shaders/flameShader";
import {
  fabricVertexShader,
  fabricFragmentShader,
} from "./shaders/fabricSwayShader";

export function DiyaFlame({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const matARef = useRef<THREE.ShaderMaterial>(null);
  const matBRef = useRef<THREE.ShaderMaterial>(null);
  const offset = useMemo(() => Math.random() * 10, []);

  const uniformsA = useMemo(
    () => ({
      uTime: { value: offset },
      uScale: { value: scale },
    }),
    [offset, scale]
  );

  const uniformsB = useMemo(
    () => ({
      uTime: { value: offset + 1.7 },
      uScale: { value: scale },
    }),
    [offset, scale]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (matARef.current) matARef.current.uniforms.uTime.value = t + offset;
    if (matBRef.current) matBRef.current.uniforms.uTime.value = t + offset + 1.7;
  });

  return (
    <group position={position}>
      {/* Brass Pedestal Foot */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.11 * scale, 0.14 * scale, 0.04 * scale, 14]} />
        <meshStandardMaterial color="#B8860B" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Brass Diya Bowl */}
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.17 * scale, 0.08 * scale, 0.08 * scale, 14]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Oil Pool */}
      <mesh position={[0, 0.108 * scale, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.14 * scale, 14]} />
        <meshStandardMaterial color="#92400E" roughness={0.15} metalness={0.2} />
      </mesh>
      {/* Crossed Volumetric Flame Planes */}
      <mesh position={[0, 0.25 * scale, 0]}>
        <planeGeometry args={[0.26, 0.46]} />
        <shaderMaterial
          ref={matARef}
          vertexShader={flameVertexShader}
          fragmentShader={flameFragmentShader}
          uniforms={uniformsA}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0, 0.25 * scale, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.26, 0.46]} />
        <shaderMaterial
          ref={matBRef}
          vertexShader={flameVertexShader}
          fragmentShader={flameFragmentShader}
          uniforms={uniformsB}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

/**
 * Sacred Havan Kund fire with crossed volumetric flames, glowing ember coals,
 * samidha wood logs, rising sparks, and organically flickering pointLight.
 */
export function HavanFire({
  position,
}: {
  position: [number, number, number];
}) {
  const lightRef = useRef<THREE.PointLight>(null);
  const sparksRef = useRef<THREE.Group>(null);
  const sparkSeeds = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        x: (Math.sin(i * 2.4) * 0.26),
        z: (Math.cos(i * 1.9) * 0.26),
        speed: 0.9 + (i % 4) * 0.35,
        phase: i * 0.55,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (lightRef.current) {
      lightRef.current.intensity =
        16 + Math.sin(t * 9.5) * 2.4 + Math.cos(t * 15.2) * 1.4;
    }
    if (sparksRef.current) {
      sparksRef.current.children.forEach((child, idx) => {
        const seed = sparkSeeds[idx];
        const cycle = ((t * seed.speed + seed.phase) % 1.8) / 1.8;
        child.position.set(
          seed.x + Math.sin(t * 4 + seed.phase) * 0.08,
          0.25 + cycle * 1.6,
          seed.z + Math.cos(t * 3.5 + seed.phase) * 0.08
        );
        const s = 1 - cycle;
        child.scale.setScalar(Math.max(0.01, s));
      });
    }
  });

  return (
    <group position={position}>
      {/* Glowing Ember Coal Bed */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 16]} />
        <meshStandardMaterial
          color="#7C2D12"
          emissive="#EA580C"
          emissiveIntensity={1.6}
          roughness={0.8}
        />
      </mesh>
      {/* Samidha Wood Logs */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[Math.cos((i * Math.PI) / 2) * 0.14, 0.1, Math.sin((i * Math.PI) / 2) * 0.14]}
          rotation={[0.25, (i * Math.PI) / 2 + 0.4, 0.25]}
        >
          <cylinderGeometry args={[0.045, 0.055, 0.72, 8]} />
          <meshStandardMaterial color="#451A03" roughness={0.9} />
        </mesh>
      ))}
      {/* Multi-layered Volumetric Fire */}
      <DiyaFlame position={[0, 0.04, 0]} scale={2.4} />
      <DiyaFlame position={[0.14, 0.02, 0.1]} scale={1.4} />
      <DiyaFlame position={[-0.14, 0.02, -0.08]} scale={1.4} />

      {/* Rising Ember Sparks */}
      <group ref={sparksRef}>
        {sparkSeeds.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.026, 6, 6]} />
            <meshBasicMaterial color="#FDBA74" />
          </mesh>
        ))}
      </group>

      <pointLight ref={lightRef} position={[0, 0.9, 0]} intensity={16} color="#FF7A1A" distance={16} />
    </group>
  );
}

export function SwayingDrape({
  position,
  rotation = [0, 0, 0],
  size = [3.6, 2.2],
  color = "#8B1E24",
  trimColor = "#E5C178",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  color?: string;
  trimColor?: string;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: 0.18 },
      uColor: { value: new THREE.Color(color) },
      uTrimColor: { value: new THREE.Color(trimColor) },
    }),
    [color, trimColor]
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[size[0], size[1], 18, 14]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={fabricVertexShader}
        fragmentShader={fabricFragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function MarigoldGarland({
  position,
  length = 4.4,
  sagAmount = 0.45,
}: {
  position: [number, number, number];
  length?: number;
  sagAmount?: number;
}) {
  const spheres = useMemo(() => {
    const count = 17;
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1) - 0.5;
      const x = t * length;
      const sag = -Math.cos(t * Math.PI) * sagAmount;
      return {
        pos: [x, sag, 0] as [number, number, number],
        color: i % 3 === 0 ? "#F59E0B" : i % 3 === 1 ? "#EA580C" : "#FFFBEB",
        size: i % 3 === 2 ? 0.1 : 0.14,
      };
    });
  }, [length, sagAmount]);

  return (
    <group position={position}>
      {spheres.map((s, idx) => (
        <mesh key={idx} position={s.pos}>
          <sphereGeometry args={[s.size, 10, 10]} />
          <meshStandardMaterial color={s.color} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function CarvedPillar({
  position,
  height = 3.8,
  stoneColor = "#F3E5D0",
}: {
  position: [number, number, number];
  height?: number;
  stoneColor?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.76, 0.28, 0.76]} />
        <meshStandardMaterial color="#DFCBB0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.32, 0.36, 0.12, 16]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.38 + height / 2, 0]}>
        <cylinderGeometry args={[0.22, 0.28, height, 8]} />
        <meshStandardMaterial color={stoneColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.38 + height * 0.55, 0]}>
        <torusGeometry args={[0.26, 0.04, 10, 20]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.38 + height + 0.12, 0]}>
        <cylinderGeometry args={[0.42, 0.24, 0.26, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.38 + height + 0.3, 0]}>
        <boxGeometry args={[0.72, 0.16, 0.72]} />
        <meshStandardMaterial color={stoneColor} roughness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Realistic curved Coconut Palm Tree with ringed trunk segments, coconut cluster,
 * and 10 arching feathered palm fronds swaying organically in the breeze.
 */
export function RoyalPalmTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);

  const trunkSegments = useMemo(() => {
    const segs = 10;
    return Array.from({ length: segs }, (_, i) => {
      const t = i / (segs - 1);
      const y = i * 0.31 + 0.16;
      const x = Math.pow(t, 1.5) * 0.42;
      const rBottom = 0.2 - t * 0.09;
      const rTop = 0.185 - t * 0.09;
      return {
        pos: [x, y, 0] as [number, number, number],
        rotZ: -t * 0.22,
        rBottom,
        rTop,
      };
    });
  }, []);

  const fronds = useMemo(() => {
    const count = 10;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.18;
      const droop = i % 2 === 0 ? 0.25 : 0.42;
      return { angle, droop };
    });
  }, []);

  const leaflets = useMemo(() => [0.28, 0.52, 0.76, 1.0, 1.24, 1.48], []);

  useFrame(({ clock }) => {
    if (crownRef.current) {
      const t = clock.getElapsedTime();
      crownRef.current.rotation.z = Math.sin(t * 1.25 + position[0]) * 0.05;
      crownRef.current.rotation.x = Math.cos(t * 0.95 + position[2]) * 0.035;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Curved Ringed Coconut Trunk */}
      {trunkSegments.map((seg, idx) => (
        <mesh
          key={idx}
          position={seg.pos}
          rotation={[0, 0, seg.rotZ]}
        >
          <cylinderGeometry args={[seg.rTop, seg.rBottom, 0.34, 10]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#6D4C3D" : "#5B3E31"}
            roughness={0.92}
          />
        </mesh>
      ))}

      {/* Crown, Coconuts & Arching Feathered Fronds */}
      <group ref={crownRef} position={[0.42, 3.05, 0]}>
        {/* Coconut Cluster */}
        {[
          [-0.12, -0.18, 0.12],
          [0.14, -0.18, 0.1],
          [0.02, -0.22, -0.14],
          [-0.08, -0.24, -0.02],
        ].map((cPos, idx) => (
          <mesh key={idx} position={cPos as [number, number, number]} scale={[1, 1.18, 1]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial color="#4A2E1B" roughness={0.78} />
          </mesh>
        ))}

        {/* 10 Arching Fronds with Leaflets */}
        {fronds.map((f, idx) => (
          <group key={idx} rotation={[0, f.angle, 0]}>
            {/* Arching Central Spine (2-segment curve) */}
            <mesh position={[0.48, 0.08, 0]} rotation={[0, 0, -0.22 + f.droop * 0.3]}>
              <cylinderGeometry args={[0.022, 0.036, 1.0, 6]} />
              <meshStandardMaterial color="#3F6212" roughness={0.75} />
            </mesh>
            <mesh position={[1.25, -0.24 - f.droop * 0.2, 0]} rotation={[0, 0, -0.78 - f.droop * 0.4]}>
              <cylinderGeometry args={[0.01, 0.022, 0.9, 6]} />
              <meshStandardMaterial color="#4D7C0F" roughness={0.75} />
            </mesh>

            {/* Feathered Leaflets along Spine */}
            {leaflets.map((dist, lIdx) => {
              const yDrop = dist > 0.9 ? -0.16 - (dist - 0.9) * 0.45 : 0.06;
              const leafLen = 0.56 - Math.abs(dist - 0.8) * 0.22;
              return (
                <group key={lIdx} position={[dist, yDrop, 0]}>
                  <mesh position={[0, -0.06, 0.16]} rotation={[0.55, 0.2, -0.35]}>
                    <boxGeometry args={[0.08, 0.02, leafLen]} />
                    <meshStandardMaterial color="#4D7C0F" roughness={0.7} />
                  </mesh>
                  <mesh position={[0, -0.06, -0.16]} rotation={[-0.55, -0.2, -0.35]}>
                    <boxGeometry args={[0.08, 0.02, leafLen]} />
                    <meshStandardMaterial color="#3F6212" roughness={0.7} />
                  </mesh>
                </group>
              );
            })}
          </group>
        ))}
      </group>
    </group>
  );
}

export function LotusCluster({
  position,
}: {
  position: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(clock.getElapsedTime() * 1.4 + position[2]) * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 16]} />
        <meshStandardMaterial color="#3F6212" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.09, 0]}>
        <coneGeometry args={[0.2, 0.22, 7]} />
        <meshStandardMaterial color="#F472B6" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <coneGeometry args={[0.12, 0.18, 6]} />
        <meshStandardMaterial color="#FBCFE8" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function DetailedIslandBase({
  position,
  radius = 4.8,
  topColor = "#7CB342",
  sandColor = "#E6CFA9",
}: {
  position: [number, number, number];
  radius?: number;
  topColor?: string;
  sandColor?: string;
}) {
  const flowerBeds = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return [
          Math.cos(a) * (radius * 0.72),
          0.52,
          Math.sin(a) * (radius * 0.72),
        ] as [number, number, number];
      }),
    [radius]
  );

  return (
    <group position={position}>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[radius, radius * 1.18, 0.42, 36]} />
        <meshStandardMaterial color={sandColor} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[radius * 0.91, radius * 0.94, 0.22, 36]} />
        <meshStandardMaterial color="#D6BC96" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[radius * 0.85, radius * 0.88, 0.14, 36]} />
        <meshStandardMaterial color={topColor} roughness={0.82} />
      </mesh>
      {flowerBeds.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[0.26, 10, 10]} />
            <meshStandardMaterial color="#365314" roughness={0.85} />
          </mesh>
          <mesh position={[0.08, 0.16, 0.05]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#F59E0B" : "#F43F5E"}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function FloralChandelier({
  position,
}: {
  position: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.7, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.08, 10, 20]} />
        <meshStandardMaterial color="#F59E0B" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial
          color="#FFF7D6"
          emissive="#FFB74D"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}
