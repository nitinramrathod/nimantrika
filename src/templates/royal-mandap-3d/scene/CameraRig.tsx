"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CameraRigProps {
  progressRef: React.MutableRefObject<number>;
}

/**
 * Drone-shot camera rig along a CatmullRomCurve3 spline that sweeps from a wide
 * aerial archipelago overview across all 5 3D wedding islands, framing each island
 * cleanly opposite its alternating editorial card.
 */
export function CameraRig({ progressRef }: CameraRigProps) {
  const { camera, size } = useThree();
  const pointerRef = useRef({ x: 0, y: 0 });
  const currentLookAt = useRef(new THREE.Vector3(0, 1.5, 6));
  const smoothedProgress = useRef(0);

  const { positionCurve, lookAtCurve } = useMemo(() => {
    const pos = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(2, 16, 40),     // 0.00: Wide establishing overview of all 5 islands
        new THREE.Vector3(4, 7.5, 31),    // 0.16: Island 1 (Toran Gate at [-6,0,22]) on left
        new THREE.Vector3(-2, 7.8, 19),   // 0.36: Island 2 (Sangeet Garden at [8,0,10]) on right
        new THREE.Vector3(3.5, 6.8, 7.5), // 0.56: Island 3 (Sacred Mandap at [-7,0,-2]) on left
        new THREE.Vector3(-2.5, 6.8, -4.5), // 0.76: Island 4 (Couple Stage at [7,0,-14]) on right
        new THREE.Vector3(2.2, 4.4, -15.5),  // 1.00: Reception Stage aisle view (Island 5 on left, card on right)
      ],
      false,
      "catmullrom",
      0.5
    );

    const look = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 1.5, 6),
        new THREE.Vector3(-4.2, 2.2, 22),
        new THREE.Vector3(6.2, 2.2, 10),
        new THREE.Vector3(-5.0, 2.2, -2),
        new THREE.Vector3(5.2, 2.5, -14),
        new THREE.Vector3(-1.8, 2.1, -26.5),
      ],
      false,
      "catmullrom",
      0.5
    );

    return { positionCurve: pos, lookAtCurve: look };
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        pointerRef.current.x = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
        pointerRef.current.y = THREE.MathUtils.clamp((e.beta - 45) / 35, -1, 1);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  useFrame((_, delta) => {
    const targetProgress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      targetProgress,
      Math.min(1, delta * 5.2)
    );

    const t = smoothedProgress.current;
    const targetPos = positionCurve.getPointAt(t);
    const targetLook = lookAtCurve.getPointAt(t);

    const parallaxX = pointerRef.current.x * 0.7;
    const parallaxY = -pointerRef.current.y * 0.4;

    camera.position.set(
      targetPos.x + parallaxX,
      targetPos.y + parallaxY,
      targetPos.z
    );

    currentLookAt.current.lerp(
      new THREE.Vector3(
        targetLook.x + parallaxX * 0.25,
        targetLook.y + parallaxY * 0.2,
        targetLook.z
      ),
      Math.min(1, delta * 6)
    );
    camera.lookAt(currentLookAt.current);

    const aspect = size.width / Math.max(1, size.height);
    const baseFov = aspect < 0.8 ? 58 : 44;
    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - baseFov) > 0.5) {
      persp.fov = baseFov;
      persp.updateProjectionMatrix();
    }
  });

  return null;
}
