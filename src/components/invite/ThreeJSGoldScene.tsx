"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeJSGoldSceneProps {
  primaryColor?: string;
  secondaryColor?: string;
  burstTrigger?: number;
}

function createGlowTexture(hex: string): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.25, hex);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

/**
 * Real Three.js WebGL 3D golden bokeh & sparkle field that responds to scroll
 * and triggers a luminous burst when the wax-seal envelope opens.
 */
export function ThreeJSGoldScene({
  primaryColor = "rgba(218, 178, 86, 0.9)",
  secondaryColor = "rgba(255, 232, 170, 0.85)",
  burstTrigger = 0,
}: ThreeJSGoldSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef(0);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstRef.current = 1.0;
    }
  }, [burstTrigger]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 12;

    const count = 180;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
      speeds[i] = 0.004 + Math.random() * 0.012;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const glowTex = createGlowTexture(primaryColor);
    const material = new THREE.PointsMaterial({
      size: 0.48,
      map: glowTex ?? undefined,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color(0xffe7a3),
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Secondary finer stardust layer
    const dustCount = 120;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 24;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustTex = createGlowTexture(secondaryColor);
    const dustMat = new THREE.PointsMaterial({
      size: 0.25,
      map: dustTex ?? undefined,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    let scrollProgress = 0;
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = window.scrollY / max;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const posAttr = geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;

      const burst = burstRef.current;
      if (burst > 0.01) {
        burstRef.current *= 0.94;
      } else {
        burstRef.current = 0;
      }

      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i] + burst * 0.14;
        let z = posAttr.getZ(i) + burst * 0.22;
        if (y > 12) y = -12;
        if (z > 12) z = -12;
        posAttr.setY(i, y);
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      points.rotation.y = elapsed * 0.04 + scrollProgress * 1.2;
      points.rotation.x = scrollProgress * 0.35;
      dustPoints.rotation.y = -elapsed * 0.03 - scrollProgress * 0.8;
      camera.position.z = 12 - scrollProgress * 3.5;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      glowTex?.dispose();
      dustTex?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [primaryColor, secondaryColor]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
