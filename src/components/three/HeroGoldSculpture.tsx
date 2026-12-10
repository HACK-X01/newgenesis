"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function createGlitterSprite(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.25, "rgba(245, 215, 110, 0.95)");
    grad.addColorStop(0.6, "rgba(212, 175, 55, 0.3)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function HeroGoldSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 6.6 : 5.7);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Realistic studio reflections for liquid-gold metallic sheen
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Warm golden key + rim lighting
    const keyLight = new THREE.DirectionalLight(0xfff1c4, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd4af37, 4.5, 18);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const topAccent = new THREE.PointLight(0xf5d76e, 3.2, 16);
    topAccent.position.set(0, 4, -2);
    scene.add(topAccent);

    const group = new THREE.Group();
    scene.add(group);

    // Core Metallic Gold Faceted Sphere
    const coreGeom = new THREE.IcosahedronGeometry(1.18, isMobile ? 1 : 2);
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#D4AF37"),
      metalness: 0.98,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.75,
    });
    const coreMesh = new THREE.Mesh(coreGeom, goldMat);
    group.add(coreMesh);

    // Geometric Wireframe Cage
    const cageGeom = new THREE.IcosahedronGeometry(1.42, 1);
    const cageWire = new THREE.WireframeGeometry(cageGeom);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xf5d76e,
      transparent: true,
      opacity: 0.34,
    });
    const cageLines = new THREE.LineSegments(cageWire, cageMat);
    group.add(cageLines);

    // Three Orbital Metallic Gold Rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#F5D76E"),
      metalness: 1.0,
      roughness: 0.12,
      envMapIntensity: 1.8,
    });

    const ring1Geom = new THREE.TorusGeometry(1.75, 0.022, 16, isMobile ? 64 : 110);
    const ring1 = new THREE.Mesh(ring1Geom, ringMat);
    ring1.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    group.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.02, 0.016, 16, isMobile ? 64 : 110);
    const ring2 = new THREE.Mesh(ring2Geom, goldMat);
    ring2.rotation.set(-Math.PI / 3.5, Math.PI / 2.5, 0.4);
    group.add(ring2);

    const ring3Geom = new THREE.TorusGeometry(2.26, 0.01, 12, isMobile ? 48 : 96);
    const ring3 = new THREE.Mesh(ring3Geom, ringMat);
    ring3.rotation.set(Math.PI / 2.2, -0.5, 0.2);
    group.add(ring3);

    // Subtle Orbiting Golden Glitter Sparkles
    const sparkCount = isMobile ? 45 : 95;
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const r = 1.65 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      sparkPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sparkPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      sparkPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const sparkGeom = new THREE.BufferGeometry();
    sparkGeom.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    const sparkTex = createGlitterSprite();
    const sparkMat = new THREE.PointsMaterial({
      size: isMobile ? 0.11 : 0.14,
      map: sparkTex,
      color: 0xfff4c2,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkPoints = new THREE.Points(sparkGeom, sparkMat);
    group.add(sparkPoints);

    let mouseX = 0;
    let mouseY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      mouseX = ((e.clientX - cx) / Math.max(rect.width, 1)) * 0.9;
      mouseY = ((e.clientY - cy) / Math.max(rect.height, 1)) * 0.9;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const animate = () => {
      if (isVisible && !document.hidden) {
        const elapsed = clock.getElapsedTime();

        if (!reduceMotion) {
          coreMesh.rotation.y = elapsed * 0.24;
          coreMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.18;

          cageLines.rotation.y = -elapsed * 0.16;
          cageLines.rotation.z = elapsed * 0.1;

          ring1.rotation.z = elapsed * 0.35;
          ring2.rotation.z = -elapsed * 0.28;
          ring3.rotation.x = Math.PI / 2.2 + Math.sin(elapsed * 0.35) * 0.15;
          ring3.rotation.z = elapsed * 0.2;

          sparkPoints.rotation.y = elapsed * 0.12;
          sparkPoints.rotation.x = Math.cos(elapsed * 0.2) * 0.1;

          group.position.y = Math.sin(elapsed * 1.1) * 0.08;
        }

        group.rotation.y += (mouseX * 0.65 - group.rotation.y) * 0.05;
        group.rotation.x += (mouseY * 0.45 - group.rotation.x) * 0.05;

        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      coreGeom.dispose();
      cageGeom.dispose();
      cageWire.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      ring3Geom.dispose();
      sparkGeom.dispose();
      goldMat.dispose();
      ringMat.dispose();
      cageMat.dispose();
      sparkMat.dispose();
      sparkTex.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative h-[340px] w-full sm:h-[430px] lg:h-[540px]"
      aria-label="Interactive 3D metallic gold geometric sculpture"
    />
  );
}
