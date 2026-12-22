"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { skyVertexShader, skyFragmentShader } from "./shaders/skyShader";
import { waterVertexShader, waterFragmentShader } from "./shaders/waterShader";
import { petalVertexShader, petalFragmentShader } from "./shaders/petalShader";
import {
  CarvedPillar,
  DetailedIslandBase,
  DiyaFlame,
  ElephantCarvedPillar,
  FloralChandelier,
  FlyingBirds,
  HavanFire,
  LotusCluster,
  MarigoldGarland,
  MograFloralCurtain,
  PleatedSilkBackdrop,
  ReceptionPalaceStage,
  RoyalPalmTree,
  RoyalWeddingSofa,
  SwayingDrape,
  WhiteRosePedestal,
} from "./MandapProps";
import type { MediaAsset } from "@/types/invitation";

interface MandapWorldProps {
  progressRef: React.MutableRefObject<number>;
  isDark: boolean;
  heroImage?: MediaAsset;
  partnerOneImage?: MediaAsset;
  partnerTwoImage?: MediaAsset;
  galleryImages: MediaAsset[];
}

function createPortraitFallbackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, "#5B131E");
    grad.addColorStop(1, "#1D070C");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 640);

    ctx.strokeStyle = "#E5C178";
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, 464, 592);

    ctx.fillStyle = "#F5D98B";
    ctx.font = "bold 46px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Shubh Vivah", 256, 300);
    ctx.font = "italic 28px Georgia, serif";
    ctx.fillText("Blessings & Love", 256, 355);
  }
  return new THREE.CanvasTexture(canvas);
}

function useSafeTexture(url?: string): THREE.Texture {
  const fallback = useMemo(() => createPortraitFallbackTexture(), []);
  const [texture, setTexture] = useState<THREE.Texture>(fallback);

  useEffect(() => {
    if (!url) {
      setTexture(fallback);
      return;
    }
    let mounted = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(
      url,
      (loaded) => {
        if (!mounted) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (mounted) setTexture(fallback);
      }
    );
    return () => {
      mounted = false;
    };
  }, [url, fallback]);

  return texture;
}

/**
 * Matches waterVertexShader wave displacement at (x, z, t) for realistic boat buoyancy.
 */
function sampleWaterHeight(x: number, z: number, t: number): number {
  const w1 = Math.sin(x * 0.42 + t * 1.35) * 0.065;
  const w2 = Math.cos(z * 0.38 - t * 1.05) * 0.055;
  const w3 = Math.sin((x + z) * 0.65 + t * 1.7) * 0.03;
  return w1 + w2 + w3 - 0.05;
}

function SkyDome({
  progressRef,
  isDark,
}: {
  progressRef: React.MutableRefObject<number>;
  isDark: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIsDark: { value: isDark ? 1 : 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      const targetNight = isDark
        ? Math.max(0.55, progressRef.current)
        : progressRef.current * 0.9;
      matRef.current.uniforms.uIsDark.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uIsDark.value,
        targetNight,
        0.08
      );
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[120, 32, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={skyVertexShader}
        fragmentShader={skyFragmentShader}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function RipplingLake({
  progressRef,
  boatPosRef,
  isDark,
}: {
  progressRef: React.MutableRefObject<number>;
  boatPosRef: React.MutableRefObject<THREE.Vector3>;
  isDark: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNightMix: { value: isDark ? 0.6 : 0 },
      uBoatPos: { value: new THREE.Vector3(1.5, 0, 30) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uBoatPos.value.copy(boatPosRef.current);
      const target = isDark
        ? Math.max(0.55, progressRef.current)
        : progressRef.current * 0.9;
      matRef.current.uniforms.uNightMix.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uNightMix.value,
        target,
        0.08
      );
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
      <planeGeometry args={[200, 200, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={waterVertexShader}
        fragmentShader={waterFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

const ISLAND_BOUNDS = [
  { x: -6, z: 22, r: 4.8 },
  { x: 8, z: 10, r: 5.0 },
  { x: -7, z: -2, r: 5.77 },
  { x: 7, z: -14, r: 5.6 },
  { x: -3, z: -26, r: 5.46 },
];

/**
 * Realistic Indian/Tropical Wooden Sailboat (Image 1 style: blue-and-wood hull,
 * tall mast, rigging lines, billowing saffron-orange triangular sail) with hard
 * island collision clamping and 50%-on-sand beaching physics.
 */
function RoyalBoat({
  progressRef,
  boatPosRef,
}: {
  progressRef: React.MutableRefObject<number>;
  boatPosRef: React.MutableRefObject<THREE.Vector3>;
}) {
  const boatRef = useRef<THREE.Group>(null);
  const sailRef = useRef<THREE.Mesh>(null);
  const leftOarRef = useRef<THREE.Mesh>(null);
  const rightOarRef = useRef<THREE.Mesh>(null);
  const smoothed = useRef(0);
  const currentRoll = useRef(0);

  // Waypoints keep the boat in open water and kiss the outer sandy beaches (~50% on sand)
  const boatCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.8, 0.0, 31.5),
        new THREE.Vector3(-0.9, 0.0, 22.8), // Kisses Island 1 outer sand shore
        new THREE.Vector3(2.8, 0.0, 11.4),  // Kisses Island 2 outer sand shore
        new THREE.Vector3(-1.1, 0.0, -0.5), // Kisses Island 3 outer sand shore
        new THREE.Vector3(1.2, 0.0, -13.2), // Kisses Island 4 outer sand shore
        new THREE.Vector3(0.4, 0.0, -21.2), // Kisses Island 5 outer sand shore
      ]),
    []
  );

  useFrame(({ clock }, delta) => {
    if (!boatRef.current) return;
    const tClock = clock.getElapsedTime();
    const targetP = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const velocity = targetP - smoothed.current;
    smoothed.current = THREE.MathUtils.lerp(
      smoothed.current,
      targetP,
      Math.min(1, delta * 4.5)
    );

    const t = smoothed.current;
    const pos = boatCurve.getPointAt(t);
    const tan = boatCurve.getTangentAt(t);
    const nextT = Math.min(1, t + 0.03);
    const nextTan = boatCurve.getTangentAt(nextT);

    // Hard collision & 50%-on-sand beaching physics against all 5 islands
    let bx = pos.x;
    let bz = pos.z;
    let maxSandHeight = -1;
    let maxBeachedFactor = 0;

    for (const isl of ISLAND_BOUNDS) {
      const dx = bx - isl.x;
      const dz = bz - isl.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      const minSafeDist = isl.r * 0.96; // Bow can reach 50% onto sand, never inside lawn/mandap
      const outerSandDist = isl.r * 1.24;

      if (dist < minSafeDist) {
        bx = isl.x + (dx / dist) * minSafeDist;
        bz = isl.z + (dz / dist) * minSafeDist;
      }

      const clampedDist = Math.hypot(bx - isl.x, bz - isl.z);
      if (clampedDist <= outerSandDist) {
        const factor = THREE.MathUtils.clamp(
          (outerSandDist - clampedDist) / (outerSandDist - minSafeDist),
          0,
          1
        );
        const sandY = factor * 0.24;
        if (sandY > maxSandHeight) {
          maxSandHeight = sandY;
          maxBeachedFactor = factor;
        }
      }
    }

    // Buoyancy when on water vs grounded gently on sloping sand
    const hCenter = sampleWaterHeight(bx, bz, tClock);
    const hBow = sampleWaterHeight(bx + tan.x * 1.1, bz + tan.z * 1.1, tClock);
    const hStern = sampleWaterHeight(bx - tan.x * 1.1, bz - tan.z * 1.1, tClock);
    const finalY = Math.max(hCenter + 0.06, maxSandHeight + 0.05);

    const turnCross = tan.x * nextTan.z - tan.z * nextTan.x;
    const waterRoll =
      turnCross * 1.5 * Math.sign(velocity || 1) + Math.sin(tClock * 1.8) * 0.035;
    const targetRoll = THREE.MathUtils.clamp(
      waterRoll * (1 - maxBeachedFactor * 0.7),
      -0.25,
      0.25
    );
    currentRoll.current = THREE.MathUtils.lerp(
      currentRoll.current,
      targetRoll,
      Math.min(1, delta * 5)
    );

    boatRef.current.position.set(bx, finalY, bz);
    boatPosRef.current.copy(boatRef.current.position);

    const lookTarget = new THREE.Vector3(bx + tan.x, finalY, bz + tan.z);
    boatRef.current.lookAt(lookTarget);

    // Nose pitches slightly up when beached 50% on sloping sand
    const wavePitch = Math.atan2(hBow - hStern, 2.2) - velocity * 0.4;
    const beachPitch = maxBeachedFactor * 0.14;
    boatRef.current.rotateX(-(wavePitch * (1 - maxBeachedFactor * 0.6) + beachPitch));
    boatRef.current.rotateZ(currentRoll.current);

    if (sailRef.current) {
      sailRef.current.rotation.y = Math.sin(tClock * 1.9) * 0.08;
    }
    const rowSpeed = 2.0 + Math.min(6, Math.abs(velocity) * 80);
    if (leftOarRef.current && rightOarRef.current) {
      leftOarRef.current.rotation.x = Math.sin(tClock * rowSpeed) * 0.35;
      rightOarRef.current.rotation.x = Math.sin(tClock * rowSpeed) * 0.35;
    }
  });

  return (
    <group ref={boatRef}>
      {/* Blue-Painted Wooden Lower Hull (Image 1 style) */}
      <mesh position={[0, 0.14, 0]} scale={[1, 0.55, 2.35]}>
        <sphereGeometry args={[0.62, 16, 12]} />
        <meshStandardMaterial color="#1E5F8A" roughness={0.5} />
      </mesh>
      {/* Warm Teak Deck Plank Floor */}
      <mesh position={[0, 0.26, 0]} scale={[0.92, 0.12, 2.05]}>
        <cylinderGeometry args={[0.52, 0.45, 0.5, 16]} />
        <meshStandardMaterial color="#A16236" roughness={0.65} />
      </mesh>
      {/* Curved Golden-Wood Gunwale Rail */}
      <mesh position={[0, 0.34, 0]} scale={[0.96, 0.16, 2.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.52, 0.06, 10, 24]} />
        <meshStandardMaterial color="#D4A349" metalness={0.5} roughness={0.32} />
      </mesh>
      {/* Raised Pointed Prow */}
      <mesh position={[0, 0.52, 1.38]} rotation={[0.55, 0, 0]}>
        <coneGeometry args={[0.13, 0.58, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Tall Wooden Sail Mast */}
      <mesh position={[0, 1.55, 0.05]}>
        <cylinderGeometry args={[0.032, 0.05, 2.55, 8]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.75} />
      </mesh>
      {/* Horizontal Boom */}
      <mesh position={[0, 0.72, -0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.024, 0.028, 1.15, 8]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.75} />
      </mesh>
      {/* Vibrant Saffron-Orange Billowing Sail (Image 1 style) */}
      <mesh ref={sailRef} position={[0, 1.65, -0.35]} rotation={[0, Math.PI / 2, 0]}>
        <coneGeometry args={[0.62, 1.85, 3]} />
        <meshStandardMaterial color="#F97316" roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
      {/* Animated Rowing Oars */}
      <mesh ref={leftOarRef} position={[-0.58, 0.25, 0.1]} rotation={[0, 0, 0.75]}>
        <cylinderGeometry args={[0.02, 0.03, 1.25, 6]} />
        <meshStandardMaterial color="#78350F" roughness={0.7} />
      </mesh>
      <mesh ref={rightOarRef} position={[0.58, 0.25, 0.1]} rotation={[0, 0, -0.75]}>
        <cylinderGeometry args={[0.02, 0.03, 1.25, 6]} />
        <meshStandardMaterial color="#78350F" roughness={0.7} />
      </mesh>
      {/* Glowing Bow Diya Lantern */}
      <DiyaFlame position={[0, 0.36, 1.02]} scale={0.95} />
    </group>
  );
}

function FloatingGalleryFrame({
  url,
  position,
  rotation,
}: {
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const tex = useSafeTexture(url);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(clock.getElapsedTime() * 1.2 + position[0]) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <mesh position={[0, -0.95, -0.08]} rotation={[0.15, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 1.2, 8]} />
        <meshStandardMaterial color="#B8860B" metalness={0.8} />
      </mesh>
      <mesh>
        <boxGeometry args={[1.32, 1.62, 0.07]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.16, 1.46]} />
        <meshStandardMaterial map={tex} />
      </mesh>
    </group>
  );
}

function PetalParticles({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, uniforms } = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 68;
      phases[i] = Math.random() * 10;
      speeds[i] = 0.6 + Math.random() * 0.9;
      sizes[i] = 0.35 + Math.random() * 0.5;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const uni = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColorA: { value: new THREE.Color("#FFB300") },
      uColorB: { value: new THREE.Color("#F43F5E") },
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uScroll.value = progressRef.current;
    }
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={petalVertexShader}
        fragmentShader={petalFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function WeddingArchipelago({
  progressRef,
  isDark,
  heroImage,
  partnerOneImage,
  partnerTwoImage,
  galleryImages,
}: MandapWorldProps) {
  const heroTexture = useSafeTexture(heroImage?.url);
  const groomTexture = useSafeTexture(partnerOneImage?.url || heroImage?.url);
  const brideTexture = useSafeTexture(partnerTwoImage?.url || heroImage?.url);
  const gallerySlice = galleryImages.slice(0, 6);
  const boatPosRef = useRef(new THREE.Vector3(1.5, 0, 30));

  const lotusSpots: [number, number, number][] = useMemo(
    () => [
      [-1.5, 0.02, 26],
      [2.8, 0.02, 18],
      [-3.5, 0.02, 11],
      [2.5, 0.02, 2],
      [-2.8, 0.02, -8],
      [3.2, 0.02, -19],
    ],
    []
  );

  return (
    <>
      <SkyDome progressRef={progressRef} isDark={isDark} />
      <RipplingLake
        progressRef={progressRef}
        boatPosRef={boatPosRef}
        isDark={isDark}
      />

      <ambientLight intensity={isDark ? 0.65 : 1.05} color="#FFE4B5" />
      <directionalLight position={[14, 22, 18]} intensity={1.55} color="#FFD59A" />

      {lotusSpots.map((pos, i) => (
        <LotusCluster key={i} position={pos} />
      ))}

      <FlyingBirds />

      <RoyalBoat progressRef={progressRef} boatPosRef={boatPosRef} />

      {/* ISLAND 1 ([-6, 0, 22]): DETAILED GRAND TORAN GATE ISLAND */}
      <group position={[-6, 0, 22]}>
        <DetailedIslandBase position={[0, 0, 0]} radius={4.8} topColor="#82B366" />
        <mesh position={[0, 0.48, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.2, 4.6]} />
          <meshStandardMaterial color="#8B1E24" roughness={0.85} />
        </mesh>
        <CarvedPillar position={[-2.1, 0.45, 0]} height={3.5} />
        <CarvedPillar position={[2.1, 0.45, 0]} height={3.5} />
        <mesh position={[0, 4.35, 0]}>
          <boxGeometry args={[5.4, 0.42, 0.72]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 3.8, 0]}>
          <torusGeometry args={[1.7, 0.14, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#E5C178" metalness={0.8} roughness={0.2} />
        </mesh>
        {[-2.1, 0, 2.1].map((x, idx) => (
          <mesh key={idx} position={[x, 4.82, 0]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
        {[-0.9, 0, 0.9].map((x, idx) => (
          <mesh key={idx} position={[x, 3.45, 0.25]}>
            <coneGeometry args={[0.12, 0.24, 12]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.85} />
          </mesh>
        ))}
        <MarigoldGarland position={[0, 4.05, 0.38]} length={4.2} />
        <SwayingDrape position={[-1.4, 2.9, 0.34]} size={[1.35, 2.0]} />
        <SwayingDrape position={[1.4, 2.9, 0.34]} size={[1.35, 2.0]} />
        <RoyalPalmTree position={[-3.3, 0.45, -1.5]} scale={0.95} />
        <RoyalPalmTree position={[3.3, 0.45, -1.4]} scale={0.9} />
        <DiyaFlame position={[-2.2, 0.48, 2.0]} scale={0.95} />
        <DiyaFlame position={[2.2, 0.48, 2.0]} scale={0.95} />
      </group>

      {/* ISLAND 2 ([8, 0, 10]): DETAILED SANGEET & MEHENDI GARDEN */}
      <group position={[8, 0, 10]}>
        <DetailedIslandBase position={[0, 0, 0]} radius={5.0} topColor="#7CB342" />
        <mesh position={[0, 0.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.4, 2.2, 24]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.3, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 3.8, 12]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.75} />
        </mesh>
        <mesh position={[0, 4.1, 0]}>
          <coneGeometry args={[3.5, 1.5, 8]} />
          <meshStandardMaterial color="#E67E22" roughness={0.6} />
        </mesh>
        <mesh position={[0, 4.95, 0]}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.85} />
        </mesh>
        <mesh position={[-1.4, 0.72, 0.5]}>
          <boxGeometry args={[1.4, 0.36, 0.8]} />
          <meshStandardMaterial color="#9D174D" roughness={0.75} />
        </mesh>
        <mesh position={[1.4, 0.75, 0.6]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.24, 0.68, 14]} />
          <meshStandardMaterial color="#92400E" roughness={0.6} />
        </mesh>
        <RoyalPalmTree position={[-3.4, 0.45, -1.6]} scale={1.0} />
        <RoyalPalmTree position={[3.3, 0.45, -1.2]} scale={0.88} />
        <DiyaFlame position={[-1.9, 0.48, 2.0]} />
        <DiyaFlame position={[1.9, 0.48, 2.0]} />
      </group>

      {/* ISLAND 3 ([-7, 0, -2]): ULTRA-REALISTIC 3-BAY CARVED GOLDEN-TEAK MANDAP */}
      <group position={[-7, 0, -2]} scale={0.78}>
        <DetailedIslandBase position={[0, 0, 0]} radius={7.4} topColor="#9CCC65" />
        {/* Grand Stepped Ivory Marble Stage Platform */}
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[11.2, 0.34, 6.2]} />
          <meshStandardMaterial color="#F4EFE6" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[10.8, 0.06, 5.8]} />
          <meshStandardMaterial color="#D4A349" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Pleated Ivory Silk Backdrop + Vertical Crimson Garlands + Golden Medallion */}
        <PleatedSilkBackdrop position={[0, 0.76, -2.5]} width={10.2} height={4.6} />

        {/* Central Bay 4 Massive Elephant-Base Carved Pillars */}
        {[
          [-2.2, 0.76, -1.9],
          [2.2, 0.76, -1.9],
          [-2.2, 0.76, 1.9],
          [2.2, 0.76, 1.9],
        ].map((pos, idx) => (
          <ElephantCarvedPillar
            key={`center-p-${idx}`}
            position={pos as [number, number, number]}
            height={3.9}
          />
        ))}

        {/* Flanking Left & Right Wing Elephant-Base Pillars (3-Bay Mandap) */}
        {[
          [-4.8, 0.76, -1.4],
          [-4.8, 0.76, 1.4],
          [4.8, 0.76, -1.4],
          [4.8, 0.76, 1.4],
        ].map((pos, idx) => (
          <ElephantCarvedPillar
            key={`wing-p-${idx}`}
            position={pos as [number, number, number]}
            height={3.2}
          />
        ))}

        {/* Central Coffered Ceiling Entablature + Carved Pediment Crown + Kalash Finials */}
        <mesh position={[0, 5.15, 0]}>
          <boxGeometry args={[5.3, 0.48, 4.7]} />
          <meshStandardMaterial color="#B8843F" roughness={0.38} metalness={0.3} />
        </mesh>
        <mesh position={[0, 5.45, 2.38]}>
          <boxGeometry args={[5.45, 0.16, 0.14]} />
          <meshStandardMaterial color="#E5C178" metalness={0.65} roughness={0.25} />
        </mesh>
        {/* Central Carved Scalloped Crown Pediment */}
        <mesh position={[0, 5.82, 2.2]} rotation={[0, 0, Math.PI / 4]}>
          <coneGeometry args={[0.9, 1.2, 4]} />
          <meshStandardMaterial color="#C8964B" metalness={0.45} roughness={0.35} />
        </mesh>
        {[-2.2, 2.2].map((x, idx) => (
          <mesh key={`kalash-top-${idx}`} position={[x, 5.65, 1.9]}>
            <sphereGeometry args={[0.22, 12, 12]} />
            <meshStandardMaterial color="#E5C178" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}

        {/* Left & Right Wing Beams + Carved Jaali Arch Panels */}
        {[-3.5, 3.5].map((x, idx) => (
          <group key={`wing-${idx}`} position={[x, 4.25, 0]}>
            <mesh>
              <boxGeometry args={[2.8, 0.36, 3.5]} />
              <meshStandardMaterial color="#B8843F" roughness={0.42} metalness={0.25} />
            </mesh>
            {/* Carved Jaali Arch Spandrel */}
            <mesh position={[0, -0.55, 1.4]}>
              <torusGeometry args={[1.05, 0.1, 10, 24, Math.PI]} />
              <meshStandardMaterial color="#D4A349" metalness={0.55} roughness={0.32} />
            </mesh>
          </group>
        ))}

        {/* Warm Recessed Ceiling Spotlights */}
        {[
          [-1.2, 4.88, 1.2],
          [0, 4.88, 1.2],
          [1.2, 4.88, 1.2],
          [-3.5, 4.02, 1.0],
          [3.5, 4.02, 1.0],
        ].map((pos, idx) => (
          <mesh key={`spot-${idx}`} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color="#FFFBEB" />
          </mesh>
        ))}

        {/* Dense Hanging White Jasmine & Red Rose Mogra Floral Curtains */}
        <MograFloralCurtain position={[0, 4.9, 0.1]} width={3.6} depth={2.8} rows={4} cols={9} />

        {/* Groom Single Portrait in Left Wing & Bride Single Portrait in Right Wing */}
        <group position={[-3.5, 2.3, 0.15]}>
          <mesh>
            <boxGeometry args={[1.45, 1.85, 0.08]} />
            <meshStandardMaterial color="#D4A349" metalness={0.75} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.25, 1.65]} />
            <meshStandardMaterial map={groomTexture} roughness={0.35} />
          </mesh>
        </group>

        <group position={[3.5, 2.3, 0.15]}>
          <mesh>
            <boxGeometry args={[1.45, 1.85, 0.08]} />
            <meshStandardMaterial color="#D4A349" metalness={0.75} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.25, 1.65]} />
            <meshStandardMaterial map={brideTexture} roughness={0.35} />
          </mesh>
        </group>

        {/* White Tufted Royal Wedding Settee / Sofa */}
        <RoyalWeddingSofa position={[0, 0.78, -0.5]} scale={1.1} />

        {/* Sacred Copper Havan Kund + Living Multi-Layered Fire in Front */}
        <mesh position={[0, 0.94, 1.45]}>
          <boxGeometry args={[1.1, 0.32, 1.1]} />
          <meshStandardMaterial color="#B45309" metalness={0.5} roughness={0.4} />
        </mesh>
        <HavanFire position={[0, 1.12, 1.45]} />

        {/* Twin Tall White Rose Pedestals & Carved Kalash Posts */}
        <WhiteRosePedestal position={[-4.8, 0.76, 2.35]} scale={0.95} />
        <WhiteRosePedestal position={[4.8, 0.76, 2.35]} scale={0.95} />
        <pointLight position={[0, 4.4, 0.8]} intensity={14} color="#FFE4B5" distance={16} />
      </group>

      {/* ISLAND 4 ([7, 0, -14]): DETAILED COUPLE STAGE & 3D GALLERY */}
      <group position={[7, 0, -14]}>
        <DetailedIslandBase position={[0, 0, 0]} radius={5.6} topColor="#8BC34A" />
        <mesh position={[0, 0.65, -0.3]}>
          <boxGeometry args={[6.2, 0.4, 3.8]} />
          <meshStandardMaterial color="#F3E7D5" roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.65, -0.45]}>
          <torusGeometry args={[2.0, 0.14, 16, 48, Math.PI]} />
          <meshStandardMaterial
            color="#E5C178"
            metalness={0.85}
            roughness={0.2}
            emissive="#8F6B24"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh position={[0, 2.65, -0.45]}>
          <torusGeometry args={[2.3, 0.08, 12, 48, Math.PI]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.85} />
        </mesh>
        <mesh position={[0, 2.45, -0.35]}>
          <planeGeometry args={[2.4, 3.0]} />
          <meshStandardMaterial map={heroTexture} roughness={0.35} />
        </mesh>
        {/* Groom & Bride Single Portraits Flanking the Stage */}
        {partnerOneImage?.url && (
          <group position={[-2.2, 2.1, 0.25]} rotation={[0, 0.22, 0]}>
            <mesh>
              <boxGeometry args={[1.15, 1.45, 0.06]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0.04]}>
              <planeGeometry args={[1.0, 1.3]} />
              <meshStandardMaterial map={groomTexture} />
            </mesh>
          </group>
        )}
        {partnerTwoImage?.url && (
          <group position={[2.2, 2.1, 0.25]} rotation={[0, -0.22, 0]}>
            <mesh>
              <boxGeometry args={[1.15, 1.45, 0.06]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0.04]}>
              <planeGeometry args={[1.0, 1.3]} />
              <meshStandardMaterial map={brideTexture} />
            </mesh>
          </group>
        )}
        <FloralChandelier position={[-2.4, 3.6, 0.6]} />
        <FloralChandelier position={[2.4, 3.6, 0.6]} />
        <RoyalPalmTree position={[-4.0, 0.45, -2.0]} scale={0.95} />
        <RoyalPalmTree position={[4.0, 0.45, -2.0]} scale={0.95} />
        <pointLight position={[0, 3.2, 1.4]} intensity={14} color="#FFD27D" distance={15} />

        {gallerySlice.map((img, idx) => {
          const angle =
            ((idx - (gallerySlice.length - 1) / 2) /
              Math.max(1, gallerySlice.length)) *
            1.4;
          const x = Math.sin(angle) * 4.4;
          const z = Math.cos(angle) * 1.5 - 0.3;
          return (
            <FloatingGalleryFrame
              key={img.publicId || idx}
              url={img.url}
              position={[x, 2.0 + (idx % 2) * 0.4, z]}
              rotation={[0, -angle * 0.6, 0]}
            />
          );
        })}
      </group>

      {/* ISLAND 5 ([-3, 0, -26]): PIXEL-ACCURATE 3D RECEPTION STAGE PAVILION */}
      <group position={[-3, 0, -26]} scale={0.78}>
        <DetailedIslandBase position={[0, 0, 0]} radius={7.0} topColor="#4D7C0F" />
        <ReceptionPalaceStage position={[0, 0.04, 0.2]} />
        <RoyalPalmTree position={[-5.2, 0.45, -2.5]} scale={1.0} />
        <RoyalPalmTree position={[5.2, 0.45, -2.5]} scale={1.0} />
        <DiyaFlame position={[-1.4, 0.48, 5.4]} scale={1.0} />
        <DiyaFlame position={[1.4, 0.48, 5.4]} scale={1.0} />
      </group>
    </>
  );
}

export function MandapWorld({
  progressRef,
  isDark,
  heroImage,
  partnerOneImage,
  partnerTwoImage,
  galleryImages,
}: MandapWorldProps) {
  return (
    <div className="fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [2, 16, 40], fov: 44, near: 0.1, far: 180 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <CameraRig progressRef={progressRef} />
        <WeddingArchipelago
          progressRef={progressRef}
          isDark={isDark}
          heroImage={heroImage}
          partnerOneImage={partnerOneImage}
          partnerTwoImage={partnerTwoImage}
          galleryImages={galleryImages}
        />
        <PetalParticles progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
