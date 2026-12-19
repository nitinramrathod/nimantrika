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

function createRingedBarkTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#5D4037";
  ctx.fillRect(0, 0, 128, 256);

  for (let y = 0; y < 256; y += 14) {
    ctx.fillStyle = y % 28 === 0 ? "#3E2723" : "#4E342E";
    ctx.fillRect(0, y, 128, 5);
    ctx.fillStyle = "#795548";
    ctx.fillRect(0, y + 5, 128, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

/**
 * Realistic Coconut Palm Tree (Image 2 style):
 * ringed curved trunk with fibrous crown cap, coconut cluster, and 14 continuous
 * CatmullRomCurve3 arching fronds whose leaflets attach directly onto the spine
 * curve (never floating in air) and sway organically in wind gusts.
 */
export function RoyalPalmTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);
  const frondRefs = useRef<(THREE.Group | null)[]>([]);
  const barkTex = useMemo(() => createRingedBarkTexture(), []);

  const trunkSegments = useMemo(() => {
    const segs = 12;
    return Array.from({ length: segs }, (_, i) => {
      const t = i / (segs - 1);
      const y = i * 0.28 + 0.14;
      const x = Math.pow(t, 1.45) * 0.36;
      const rBottom = 0.21 - t * 0.1;
      const rTop = 0.195 - t * 0.1;
      return {
        pos: [x, y, 0] as [number, number, number],
        rotZ: -t * 0.18,
        rBottom,
        rTop,
      };
    });
  }, []);

  // Build exact arched spine TubeGeometry + connected leaflet transforms along the curve
  const { spineGeometry, leafletGeom, leafletData } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.45, 0.22, 0),
      new THREE.Vector3(1.0, 0.16, 0),
      new THREE.Vector3(1.55, -0.15, 0),
      new THREE.Vector3(2.0, -0.58, 0),
    ]);
    const tube = new THREE.TubeGeometry(curve, 14, 0.024, 6, false);

    // Tapered slender leaflet blade whose origin (0,0,0) is at its base stem
    const blade = new THREE.ConeGeometry(0.036, 1.0, 4);
    blade.translate(0, 0.5, 0);

    const leaves: {
      pos: [number, number, number];
      len: number;
      pitchZ: number;
    }[] = [];

    const count = 13;
    for (let i = 1; i <= count; i++) {
      const u = 0.12 + (i / count) * 0.84;
      const pt = curve.getPointAt(u);
      const tan = curve.getTangentAt(u);
      const pitchZ = Math.atan2(tan.y, tan.x) - 0.35;
      const len = 0.62 * Math.sin(u * Math.PI * 0.85 + 0.2) + 0.18;
      leaves.push({
        pos: [pt.x, pt.y, pt.z],
        len,
        pitchZ,
      });
    }

    return { spineGeometry: tube, leafletGeom: blade, leafletData: leaves };
  }, []);

  const fronds = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => {
      const isUpper = i >= 8;
      const angle =
        (i / (isUpper ? 6 : 8)) * Math.PI * 2 + (isUpper ? 0.35 : 0);
      const basePitch = isUpper ? 0.26 : -0.05;
      const phase = i * 0.85 + position[0] * 0.4;
      return { angle, basePitch, isUpper, phase };
    });
  }, [position]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (crownRef.current) {
      crownRef.current.rotation.z = Math.sin(t * 1.15 + position[0]) * 0.04;
      crownRef.current.rotation.x = Math.cos(t * 0.9 + position[2]) * 0.03;
    }
    frondRefs.current.forEach((fGroup, idx) => {
      if (!fGroup) return;
      const f = fronds[idx];
      if (!f) return;
      const gust = Math.sin(t * 2.6 + f.phase) * 0.065;
      const flutter = Math.sin(t * 6.0 + f.phase * 1.7) * 0.025;
      fGroup.rotation.z = f.basePitch + gust + flutter;
      fGroup.rotation.x = Math.cos(t * 3.4 + f.phase) * 0.035;
    });
  });

  return (
    <group position={position} scale={scale}>
      {/* Ringed Curved Coconut Trunk */}
      {trunkSegments.map((seg, idx) => (
        <mesh key={idx} position={seg.pos} rotation={[0, 0, seg.rotZ]}>
          <cylinderGeometry args={[seg.rTop, seg.rBottom, 0.31, 10]} />
          <meshStandardMaterial
            map={barkTex ?? undefined}
            color="#8D6E63"
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* Crown Hub Anchored Directly Onto Top of Trunk */}
      <group ref={crownRef} position={[0.36, 3.24, 0]}>
        {/* Fibrous Palm Heart Cap */}
        <mesh position={[0, -0.02, 0]}>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#4E342E" roughness={0.9} />
        </mesh>

        {/* Coconut Cluster */}
        {[
          [-0.12, -0.14, 0.12],
          [0.14, -0.14, 0.1],
          [0.02, -0.18, -0.14],
          [-0.08, -0.2, -0.02],
        ].map((cPos, idx) => (
          <mesh key={idx} position={cPos as [number, number, number]} scale={[1, 1.18, 1]}>
            <sphereGeometry args={[0.115, 10, 10]} />
            <meshStandardMaterial color="#4A2E1B" roughness={0.78} />
          </mesh>
        ))}

        {/* 14 Connected Arching Fronds */}
        {fronds.map((f, idx) => (
          <group key={idx} rotation={[0, f.angle, 0]}>
            <group
              ref={(el) => {
                frondRefs.current[idx] = el;
              }}
              rotation={[0, 0, f.basePitch]}
            >
              {/* Continuous Curved Spine Starting at (0,0,0) Inside Crown */}
              <mesh geometry={spineGeometry}>
                <meshStandardMaterial color="#2F5E12" roughness={0.7} />
              </mesh>

              {/* Left & Right Leaflets Anchored Directly on Spine Curve */}
              {leafletData.map((leaf, lIdx) => (
                <group key={lIdx} position={leaf.pos}>
                  <mesh
                    geometry={leafletGeom}
                    scale={[1, leaf.len, 1]}
                    rotation={[1.15, 0.2, leaf.pitchZ]}
                  >
                    <meshStandardMaterial color="#3B7A1A" roughness={0.62} />
                  </mesh>
                  <mesh
                    geometry={leafletGeom}
                    scale={[1, leaf.len, 1]}
                    rotation={[-1.15, -0.2, leaf.pitchZ]}
                  >
                    <meshStandardMaterial color="#2D6614" roughness={0.62} />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Animated 3D Indian Roller / Neelkanth Birds (Image 3 style)
 * circling gracefully over the wedding islands with flapping articulated wings.
 */
export function FlyingBirds() {
  const birdRefs = useRef<(THREE.Group | null)[]>([]);
  const leftWingRefs = useRef<(THREE.Group | null)[]>([]);
  const rightWingRefs = useRef<(THREE.Group | null)[]>([]);

  const birds = useMemo(
    () => [
      { cx: -6, cz: 22, r: 6.5, y: 7.2, speed: 0.42, phase: 0.0 },
      { cx: -6, cz: 22, r: 7.5, y: 8.1, speed: 0.38, phase: 1.8 },
      { cx: 8, cz: 10, r: 7.0, y: 7.5, speed: 0.45, phase: 0.9 },
      { cx: -7, cz: -2, r: 8.5, y: 8.8, speed: 0.36, phase: 2.6 },
      { cx: -7, cz: -2, r: 9.2, y: 9.4, speed: 0.34, phase: 4.1 },
      { cx: 7, cz: -14, r: 7.8, y: 8.2, speed: 0.4, phase: 3.3 },
      { cx: -3, cz: -26, r: 7.2, y: 7.8, speed: 0.44, phase: 5.0 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    birds.forEach((b, idx) => {
      const group = birdRefs.current[idx];
      if (!group) return;

      const angle = t * b.speed + b.phase;
      const x = b.cx + Math.cos(angle) * b.r;
      const z = b.cz + Math.sin(angle) * b.r;
      const y = b.y + Math.sin(t * 1.4 + b.phase) * 0.45;

      const nextAngle = angle + 0.05;
      const nx = b.cx + Math.cos(nextAngle) * b.r;
      const nz = b.cz + Math.sin(nextAngle) * b.r;

      group.position.set(x, y, z);
      group.lookAt(nx, y, nz);
      group.rotateZ(0.22); // Subtle banking turn

      // Realistic flap & soar cycle
      const flap = Math.sin(t * 9.5 + b.phase * 3) * 0.62;
      const lw = leftWingRefs.current[idx];
      const rw = rightWingRefs.current[idx];
      if (lw) lw.rotation.z = flap;
      if (rw) rw.rotation.z = -flap;
    });
  });

  return (
    <group>
      {birds.map((_, idx) => (
        <group
          key={idx}
          ref={(el) => {
            birdRefs.current[idx] = el;
          }}
          scale={0.78}
        >
          {/* Chestnut-Brown Back & Torso */}
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.85, 1.5, 0.75]}>
            <sphereGeometry args={[0.18, 10, 10]} />
            <meshStandardMaterial color="#B47B48" roughness={0.6} />
          </mesh>
          {/* Turquoise Head */}
          <mesh position={[0, 0.06, 0.24]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.5} />
          </mesh>
          {/* Beak */}
          <mesh position={[0, 0.05, 0.37]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.035, 0.14, 6]} />
            <meshStandardMaterial color="#1E293B" roughness={0.4} />
          </mesh>
          {/* Fanned Turquoise & White-Tipped Tail */}
          <mesh position={[0, 0.02, -0.34]} rotation={[0.1, 0, 0]}>
            <boxGeometry args={[0.24, 0.02, 0.32]} />
            <meshStandardMaterial color="#0284C7" roughness={0.5} />
          </mesh>

          {/* Left Articulated Wing (Turquoise Inner + Indigo Outer Tips) */}
          <group
            ref={(el) => {
              leftWingRefs.current[idx] = el;
            }}
            position={[0.1, 0.05, 0.02]}
          >
            <mesh position={[0.24, 0, 0]} rotation={[0, -0.15, 0]}>
              <boxGeometry args={[0.48, 0.025, 0.22]} />
              <meshStandardMaterial color="#0EA5E9" roughness={0.5} />
            </mesh>
            <mesh position={[0.56, 0, -0.04]} rotation={[0, -0.35, 0]}>
              <boxGeometry args={[0.32, 0.02, 0.18]} />
              <meshStandardMaterial color="#1E3A8A" roughness={0.5} />
            </mesh>
          </group>

          {/* Right Articulated Wing */}
          <group
            ref={(el) => {
              rightWingRefs.current[idx] = el;
            }}
            position={[-0.1, 0.05, 0.02]}
          >
            <mesh position={[-0.24, 0, 0]} rotation={[0, 0.15, 0]}>
              <boxGeometry args={[0.48, 0.025, 0.22]} />
              <meshStandardMaterial color="#0EA5E9" roughness={0.5} />
            </mesh>
            <mesh position={[-0.56, 0, -0.04]} rotation={[0, 0.35, 0]}>
              <boxGeometry args={[0.32, 0.02, 0.18]} />
              <meshStandardMaterial color="#1E3A8A" roughness={0.5} />
            </mesh>
          </group>
        </group>
      ))}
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
  sandColor = "#EED5AC",
}: {
  position: [number, number, number];
  radius?: number;
  topColor?: string;
  sandColor?: string;
}) {
  // Sloping sandy beach profile (LatheGeometry) so the boat can beach 50% onto the sand naturally
  const beachGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0.44),
      new THREE.Vector2(radius * 0.82, 0.42),
      new THREE.Vector2(radius * 0.94, 0.3),
      new THREE.Vector2(radius * 1.12, 0.06),
      new THREE.Vector2(radius * 1.24, -0.24),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, [radius]);

  const shoreRocks = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.14;
        const r = radius * (1.02 + (i % 2) * 0.08);
        return {
          pos: [Math.cos(a) * r, 0.08, Math.sin(a) * r] as [number, number, number],
          scale: [0.36 + (i % 3) * 0.12, 0.22 + (i % 2) * 0.08, 0.3 + (i % 4) * 0.06] as [
            number,
            number,
            number,
          ],
          rotY: a * 1.7,
        };
      }),
    [radius]
  );

  const grassTufts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.25;
        const r = radius * 0.9;
        return [Math.cos(a) * r, 0.32, Math.sin(a) * r] as [number, number, number];
      }),
    [radius]
  );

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
      {/* Natural Sloping Sandy Beach Dome */}
      <mesh geometry={beachGeometry}>
        <meshStandardMaterial color={sandColor} roughness={0.92} />
      </mesh>
      {/* Lush Courtyard Lawn */}
      <mesh position={[0, 0.41, 0]}>
        <cylinderGeometry args={[radius * 0.82, radius * 0.85, 0.12, 36]} />
        <meshStandardMaterial color={topColor} roughness={0.82} />
      </mesh>
      {/* Natural Shoreline Boulders & Rocks (Image 1 style) */}
      {shoreRocks.map((rock, idx) => (
        <mesh
          key={`rock-${idx}`}
          position={rock.pos}
          scale={rock.scale}
          rotation={[0.2, rock.rotY, 0.1]}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#B8B0A4" : "#9E9589"}
            roughness={0.88}
          />
        </mesh>
      ))}
      {/* Coastal Grass Tufts on Sand */}
      {grassTufts.map((pos, idx) => (
        <mesh key={`tuft-${idx}`} position={pos}>
          <coneGeometry args={[0.14, 0.28, 5]} />
          <meshStandardMaterial color="#65A30D" roughness={0.85} />
        </mesh>
      ))}
      {/* Marigold & Rose Garden Shrubs */}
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

/**
 * Ultra-detailed carved teak-gold pillar resting on a sculpted elephant pedestal
 * matching the reference royal wedding mandap.
 */
export function ElephantCarvedPillar({
  position,
  height = 3.9,
  woodColor = "#B8843F",
  goldColor = "#D4A349",
}: {
  position: [number, number, number];
  height?: number;
  woodColor?: string;
  goldColor?: string;
}) {
  const rings = useMemo(() => [0.18, 0.34, 0.5, 0.66, 0.82], []);

  return (
    <group position={position}>
      {/* Plinth Base */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.78, 0.16, 0.78]} />
        <meshStandardMaterial color="#8A5E28" roughness={0.55} />
      </mesh>

      {/* Sculpted Elephant Pedestal */}
      <group position={[0, 0.36, 0]}>
        {/* Elephant Body */}
        <mesh scale={[1, 0.88, 1.15]}>
          <sphereGeometry args={[0.3, 14, 12]} />
          <meshStandardMaterial color={woodColor} roughness={0.48} metalness={0.22} />
        </mesh>
        {/* Elephant Head & Ears */}
        <mesh position={[0, 0.08, 0.25]}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshStandardMaterial color={goldColor} roughness={0.45} metalness={0.28} />
        </mesh>
        <mesh position={[-0.17, 0.08, 0.2]} rotation={[0, 0.35, 0]}>
          <boxGeometry args={[0.04, 0.22, 0.18]} />
          <meshStandardMaterial color={woodColor} roughness={0.5} />
        </mesh>
        <mesh position={[0.17, 0.08, 0.2]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.04, 0.22, 0.18]} />
          <meshStandardMaterial color={woodColor} roughness={0.5} />
        </mesh>
        {/* Curved Trunk */}
        <mesh position={[0, -0.06, 0.39]} rotation={[0.35, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.06, 0.28, 8]} />
          <meshStandardMaterial color={goldColor} roughness={0.45} />
        </mesh>
        {/* Elephant Legs */}
        {[
          [-0.16, -0.18, 0.16],
          [0.16, -0.18, 0.16],
          [-0.16, -0.18, -0.16],
          [0.16, -0.18, -0.16],
        ].map((leg, i) => (
          <mesh key={i} position={leg as [number, number, number]}>
            <cylinderGeometry args={[0.08, 0.09, 0.24, 8]} />
            <meshStandardMaterial color="#8A5E28" roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Turned & Ringed Carved Shaft */}
      <mesh position={[0, 0.65 + height * 0.34, 0]}>
        <cylinderGeometry args={[0.21, 0.26, height * 0.68, 12]} />
        <meshStandardMaterial color={woodColor} roughness={0.42} metalness={0.25} />
      </mesh>
      {rings.map((r, i) => (
        <mesh key={i} position={[0, 0.65 + height * 0.68 * r, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.25 - r * 0.04, 0.042, 10, 20]} />
          <meshStandardMaterial color={goldColor} metalness={0.55} roughness={0.32} />
        </mesh>
      ))}

      {/* Ornate Lotus Capital */}
      <mesh position={[0, 0.65 + height * 0.72, 0]}>
        <cylinderGeometry args={[0.36, 0.21, 0.26, 12]} />
        <meshStandardMaterial color={goldColor} metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Upper Carved Relief Panel Box */}
      <mesh position={[0, 0.65 + height * 0.88, 0]}>
        <boxGeometry args={[0.56, height * 0.26, 0.56]} />
        <meshStandardMaterial color={woodColor} roughness={0.42} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.65 + height * 0.88, 0.29]}>
        <torusGeometry args={[0.16, 0.035, 8, 16]} />
        <meshStandardMaterial color="#E5C178" metalness={0.65} roughness={0.28} />
      </mesh>
    </group>
  );
}

/**
 * Dense hanging curtain of white jasmine buds tipped with red rose blossoms
 * swaying gently beneath the mandap ceiling.
 */
export function MograFloralCurtain({
  position,
  width = 3.4,
  depth = 2.6,
  rows = 4,
  cols = 9,
}: {
  position: [number, number, number];
  width?: number;
  depth?: number;
  rows?: number;
  cols?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const strands = useMemo(() => {
    const items: { x: number; z: number; len: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / Math.max(1, cols - 1) - 0.5) * width;
        const z = (r / Math.max(1, rows - 1) - 0.5) * depth;
        const len = 1.15 + ((r + c) % 3) * 0.18;
        items.push({ x, z, len });
      }
    }
    return items;
  }, [width, depth, rows, cols]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.1) * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {strands.map((s, idx) => (
        <group key={idx} position={[s.x, 0, s.z]}>
          <mesh position={[0, -s.len / 2, 0]}>
            <cylinderGeometry args={[0.025, 0.025, s.len, 6]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.5} />
          </mesh>
          <mesh position={[0, -s.len * 0.45, 0]}>
            <sphereGeometry args={[0.055, 7, 7]} />
            <meshStandardMaterial color="#FFFBEB" roughness={0.45} />
          </mesh>
          <mesh position={[0, -s.len - 0.04, 0]}>
            <sphereGeometry args={[0.065, 8, 8]} />
            <meshStandardMaterial color="#B91C1C" roughness={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * White tufted royal wedding chaise / mandap sofa with gilded trim & legs.
 */
export function RoyalWeddingSofa({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Gold Carved Base Frame */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.85, 0.1, 0.78]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Cabriole Legs */}
      {[
        [-0.82, 0.1, 0.3],
        [0.82, 0.1, 0.3],
        [-0.82, 0.1, -0.3],
        [0.82, 0.1, -0.3],
      ].map((leg, i) => (
        <mesh key={i} position={leg as [number, number, number]}>
          <cylinderGeometry args={[0.045, 0.03, 0.2, 8]} />
          <meshStandardMaterial color="#F3E7D5" roughness={0.35} />
        </mesh>
      ))}
      {/* Plush Ivory Seat Cushion */}
      <mesh position={[0, 0.36, 0.02]}>
        <boxGeometry args={[1.76, 0.18, 0.7]} />
        <meshStandardMaterial color="#FAF7F0" roughness={0.65} />
      </mesh>
      {/* Asymmetric Curved Tufted Backrest */}
      <mesh position={[0.15, 0.72, -0.28]} rotation={[0.08, 0, -0.14]}>
        <boxGeometry args={[1.45, 0.65, 0.14]} />
        <meshStandardMaterial color="#F8F5EE" roughness={0.6} />
      </mesh>
      {/* Scrolled High Armrest */}
      <mesh position={[0.78, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.72, 12]} />
        <meshStandardMaterial color="#FAF7F0" roughness={0.6} />
      </mesh>
      {/* Low Left Armrest */}
      <mesh position={[-0.78, 0.48, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.72, 12]} />
        <meshStandardMaterial color="#FAF7F0" roughness={0.6} />
      </mesh>
    </group>
  );
}

/**
 * Tall carved golden pedestal topped with a lush white rose bouquet dome.
 */
export function WhiteRosePedestal({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.26, 0.32, 0.24, 12]} />
        <meshStandardMaterial color="#B8843F" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1.32, 12]} />
        <meshStandardMaterial color="#C8964B" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.28, 0.14, 0.18, 12]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* White Rose Dome Bouquet */}
      <mesh position={[0, 1.82, 0]}>
        <sphereGeometry args={[0.4, 14, 12]} />
        <meshStandardMaterial color="#FFFDF9" roughness={0.75} />
      </mesh>
      {[
        [0.2, 1.9, 0.22],
        [-0.22, 1.86, 0.18],
        [0.05, 2.08, -0.1],
        [-0.12, 1.96, -0.2],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#F8F5EE" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Pleated ivory silk backdrop curtain with vertical crimson-gold garlands
 * and a central carved golden Ganesha/floral medallion.
 */
export function PleatedSilkBackdrop({
  position,
  width = 8.4,
  height = 4.2,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
}) {
  const pleats = useMemo(() => {
    const count = 16;
    return Array.from({ length: count }, (_, i) => (i / (count - 1) - 0.5) * width);
  }, [width]);

  return (
    <group position={position}>
      {/* Main Silk Backing */}
      <mesh position={[0, height / 2, -0.08]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#EFECE6" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* Pleated Vertical Silk Folds */}
      {pleats.map((x, idx) => (
        <mesh key={idx} position={[x, height / 2, 0]}>
          <cylinderGeometry args={[0.14, 0.16, height, 8]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#F8F6F0" : "#E6E1D8"}
            roughness={0.75}
          />
        </mesh>
      ))}
      {/* Vertical Crimson & Gold Garlands */}
      {[-2.8, -1.6, 1.6, 2.8].map((x, idx) => (
        <mesh key={idx} position={[x, height * 0.56, 0.16]}>
          <cylinderGeometry args={[0.045, 0.045, height * 0.72, 8]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#991B1B" : "#FDE68A"}
            roughness={0.5}
          />
        </mesh>
      ))}
      {/* Central Golden Medallion Motif */}
      <group position={[0, height * 0.56, 0.18]}>
        <mesh>
          <torusGeometry args={[0.52, 0.08, 12, 24]} />
          <meshStandardMaterial color="#D4A349" metalness={0.7} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <torusGeometry args={[0.26, 0.055, 10, 18]} />
          <meshStandardMaterial color="#D4A349" metalness={0.7} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.42, 0]}>
          <torusGeometry args={[0.32, 0.06, 10, 18]} />
          <meshStandardMaterial color="#D4A349" metalness={0.7} roughness={0.28} />
        </mesh>
      </group>
    </group>
  );
}

function CrystalChandelier({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.18;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
        <meshStandardMaterial color="#E5C178" metalness={0.85} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.42, 0.24, 0.22, 16]} />
        <meshStandardMaterial
          color="#FFFBEB"
          emissive="#FDE68A"
          emissiveIntensity={1.5}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.26, 0.1, 0.22, 14]} />
        <meshStandardMaterial
          color="#FEF3C7"
          emissive="#FBBF24"
          emissiveIntensity={1.7}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0, -0.32, 0]}>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial color="#FFFBEB" emissive="#FDE68A" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

function FloralArchBand({
  position,
  radius = 1.4,
  count = 18,
}: {
  position: [number, number, number];
  radius?: number;
  count?: number;
}) {
  const blossoms = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / (count - 1)) * Math.PI;
        return {
          pos: [Math.cos(a) * radius, Math.sin(a) * radius, 0] as [number, number, number],
          color: i % 3 === 0 ? "#B91C1C" : i % 3 === 1 ? "#FFFDF7" : "#FDE68A",
          size: i % 2 === 0 ? 0.13 : 0.1,
        };
      }),
    [radius, count]
  );

  return (
    <group position={position}>
      <mesh>
        <torusGeometry args={[radius, 0.04, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} />
      </mesh>
      {blossoms.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <sphereGeometry args={[b.size, 8, 8]} />
          <meshStandardMaterial color={b.color} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function GoldRodCluster({
  position,
  height = 3.2,
}: {
  position: [number, number, number];
  height?: number;
}) {
  const rods = useMemo(
    () => [-0.24, -0.16, -0.08, 0, 0.08, 0.16, 0.24],
    []
  );
  return (
    <group position={position}>
      {rods.map((x, idx) => (
        <mesh key={idx} position={[x, height / 2, (idx % 2) * 0.05]}>
          <cylinderGeometry args={[0.025, 0.025, height, 6]} />
          <meshStandardMaterial color="#E5C178" metalness={0.85} roughness={0.22} />
        </mesh>
      ))}
      {/* Floral Vine Collar */}
      {[0.35, 0.65, 0.92].map((f, idx) => (
        <mesh key={`v-${idx}`} position={[0, height * f, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.06, 8, 14]} />
          <meshStandardMaterial color={idx % 2 === 0 ? "#B91C1C" : "#FFFDF7"} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Pixel-accurate 3D Reception Stage Pavilion inspired by the uploaded reference photo:
 * Green grass aisle & 5 steps, red/white rose borders, gold-sash guest chairs,
 * raised stage balustrade, twin flared ivory lotus trumpet canopies overflowing with
 * red/white roses, crystal chandeliers, dark velvet backdrop, candlelight wall,
 * fluted gold rod pillars, white urn vases, gold side tables, and royal loveseat.
 */
export function ReceptionPalaceStage({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const trumpetGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.32, 0.9),
      new THREE.Vector2(0.55, 1.8),
      new THREE.Vector2(1.15, 2.55),
      new THREE.Vector2(2.1, 3.05),
      new THREE.Vector2(2.45, 3.25),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  const canopyRoses = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return {
          pos: [Math.cos(a) * 2.42, 3.28, Math.sin(a) * 2.42] as [number, number, number],
          color: i % 3 === 0 ? "#B91C1C" : i % 3 === 1 ? "#FFFDF7" : "#F43F5E",
        };
      }),
    []
  );

  const aisleFlowers = useMemo(() => {
    const items: { pos: [number, number, number]; color: string }[] = [];
    for (let i = 0; i < 12; i++) {
      const z = 1.8 + i * 0.34;
      const c = i % 3 === 0 ? "#B91C1C" : i % 3 === 1 ? "#FFFDF7" : "#FDE68A";
      items.push({ pos: [-1.05, 0.56, z], color: c });
      items.push({ pos: [1.05, 0.56, z], color: c });
    }
    return items;
  }, []);

  const chairCoords = useMemo(() => {
    const coords: [number, number, number][] = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        coords.push([-1.75 - col * 0.72, 0.45, 2.5 + row * 1.0]);
        coords.push([1.75 + col * 0.72, 0.45, 2.5 + row * 1.0]);
      }
    }
    return coords;
  }, []);

  return (
    <group position={position}>
      {/* Green Grass Walkway Aisle & 5 Stepped Grass Stairs */}
      <mesh position={[0, 0.46, 3.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.0, 4.4]} />
        <meshStandardMaterial color="#3F6212" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((s) => (
        <mesh key={`step-${s}`} position={[0, 0.5 + s * 0.1, 1.4 - s * 0.25]}>
          <boxGeometry args={[2.1, 0.1, 0.28]} />
          <meshStandardMaterial color="#4D7C0F" roughness={0.88} />
        </mesh>
      ))}

      {/* Dense Floral Borders Along Grass Aisle */}
      {aisleFlowers.map((f, idx) => (
        <mesh key={`af-${idx}`} position={f.pos}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color={f.color} roughness={0.55} />
        </mesh>
      ))}

      {/* Ivory & Gold-Sash Guest Banquet Chairs */}
      {chairCoords.map((pos, idx) => (
        <group key={`chair-${idx}`} position={pos}>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            <meshStandardMaterial color="#F5EFE2" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.56, 0.18]}>
            <boxGeometry args={[0.4, 0.42, 0.08]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.7} />
          </mesh>
          {/* Golden Bow Sash */}
          <mesh position={[0, 0.54, 0.23]}>
            <boxGeometry args={[0.42, 0.1, 0.04]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Raised Stage Platform + White Balustrade Parapets */}
      <mesh position={[0, 0.72, -0.9]}>
        <boxGeometry args={[9.8, 0.52, 4.2]} />
        <meshStandardMaterial color="#F4EFE6" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.99, -0.9]}>
        <boxGeometry args={[9.6, 0.04, 4.0]} />
        <meshStandardMaterial color="#365314" roughness={0.9} />
      </mesh>
      {/* Left & Right White Balustrade Walls + Top Floral Border */}
      {[-3.0, 3.0].map((x, idx) => (
        <group key={`bal-${idx}`} position={[x, 1.05, 1.12]}>
          <mesh>
            <boxGeometry args={[3.6, 0.35, 0.18]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.55} />
          </mesh>
          {[-1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5].map((fx, fIdx) => (
            <mesh key={fIdx} position={[fx, 0.24, 0]}>
              <sphereGeometry args={[0.14, 8, 8]} />
              <meshStandardMaterial
                color={fIdx % 2 === 0 ? "#B91C1C" : "#FFFDF7"}
                roughness={0.55}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Dark Velvet Stage Backdrop Wall */}
      <mesh position={[0, 2.95, -2.85]}>
        <boxGeometry args={[10.2, 4.1, 0.15]} />
        <meshStandardMaterial color="#141115" roughness={0.92} />
      </mesh>

      {/* Warm-Lit Garden Trees Behind Stage */}
      {[-3.8, -1.5, 1.5, 3.8].map((x, idx) => (
        <mesh key={`bg-tree-${idx}`} position={[x, 4.9, -3.3]}>
          <sphereGeometry args={[1.35, 12, 10]} />
          <meshStandardMaterial
            color="#365314"
            emissive="#84CC16"
            emissiveIntensity={0.22}
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Twin Iconic Flared Ivory Lotus Trumpet Canopies */}
      {[-1.85, 1.85].map((x, idx) => (
        <group key={`trumpet-${idx}`} position={[x, 1.02, -0.6]}>
          <mesh geometry={trumpetGeometry}>
            <meshStandardMaterial color="#F4EBDC" roughness={0.5} side={THREE.DoubleSide} />
          </mesh>
          {canopyRoses.map((r, rIdx) => (
            <mesh key={rIdx} position={r.pos}>
              <sphereGeometry args={[0.15, 8, 8]} />
              <meshStandardMaterial color={r.color} roughness={0.55} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Grand Central Crystal Chandelier & Arch Chandeliers */}
      <CrystalChandelier position={[0, 3.65, -0.35]} scale={1.15} />
      <CrystalChandelier position={[0, 2.75, -1.5]} scale={0.78} />
      <CrystalChandelier position={[-3.7, 2.9, -1.2]} scale={0.75} />
      <CrystalChandelier position={[3.7, 2.9, -1.2]} scale={0.75} />

      {/* Central Floral Arch + Candlelight Wall + Royal Loveseat */}
      <FloralArchBand position={[0, 1.8, -1.65]} radius={1.45} count={20} />
      {[-1.1, -0.85, -0.6, -0.35, 0, 0.35, 0.6, 0.85, 1.1].map((cx, idx) => (
        <group key={`candle-${idx}`} position={[cx, 1.02, -2.45]}>
          <mesh position={[0, 0.45 + (idx % 3) * 0.14, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.9 + (idx % 3) * 0.28, 6]} />
            <meshStandardMaterial color="#FFFBEB" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.94 + (idx % 3) * 0.14, 0]}>
            <sphereGeometry args={[0.045, 6, 6]} />
            <meshBasicMaterial color="#FDE047" />
          </mesh>
        </group>
      ))}

      {/* Royal Carved Gold & Ivory Loveseat */}
      <group position={[0, 1.02, -1.75]}>
        <mesh position={[0, 0.26, 0]}>
          <boxGeometry args={[1.9, 0.22, 0.72]} />
          <meshStandardMaterial color="#FAF7F0" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.65, -0.28]}>
          <cylinderGeometry args={[0.68, 0.82, 0.14, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.7} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.68, -0.26]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.75, 0.12, 16]} />
          <meshStandardMaterial color="#FAF7F0" roughness={0.6} />
        </mesh>
      </group>

      {/* Fluted Gold Rod Clusters + White Urns + Gold Side Console Tables */}
      <GoldRodCluster position={[-1.9, 1.02, -1.15]} height={3.2} />
      <GoldRodCluster position={[1.9, 1.02, -1.15]} height={3.2} />

      {[-2.5, 2.5].map((x, idx) => (
        <group key={`urn-${idx}`} position={[x, 1.02, -0.7]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.26, 0.18, 1.05, 14]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.22, 0]}>
            <sphereGeometry args={[0.36, 10, 10]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {[-3.7, 3.7].map((x, idx) => (
        <group key={`wing-table-${idx}`} position={[x, 1.02, -1.3]}>
          <FloralArchBand position={[0, 0.9, -0.1]} radius={1.05} count={14} />
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[1.1, 0.1, 0.55]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
          </mesh>
          {[-0.44, 0.44].map((lx, lIdx) => (
            <mesh key={lIdx} position={[lx, 0.34, 0]}>
              <cylinderGeometry args={[0.04, 0.03, 0.68, 8]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.75} />
            </mesh>
          ))}
          <mesh position={[0, 0.88, 0]}>
            <sphereGeometry args={[0.28, 10, 10]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.7} />
          </mesh>
        </group>
      ))}

      <pointLight position={[0, 3.4, 0.6]} intensity={16} color="#FFE4B5" distance={18} />
    </group>
  );
}
