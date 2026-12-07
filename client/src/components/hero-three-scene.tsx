"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function roundedTriangle(size: number) {
  const shape = new THREE.Shape();
  const vertices = [
    new THREE.Vector2(0, size),
    new THREE.Vector2(-size * 0.88, -size * 0.62),
    new THREE.Vector2(size * 0.88, -size * 0.62),
  ];
  const radius = size * 0.19;
  const points = vertices.map((vertex, index) => {
    const previous = vertices[(index + 2) % 3];
    const next = vertices[(index + 1) % 3];
    const toPrevious = previous.clone().sub(vertex).normalize();
    const toNext = next.clone().sub(vertex).normalize();
    return {
      start: vertex.clone().add(toPrevious.multiplyScalar(radius)),
      end: vertex.clone().add(toNext.multiplyScalar(radius)),
      control: vertex,
    };
  });
  shape.moveTo(points[0].start.x, points[0].start.y);
  points.forEach((point, index) => {
    shape.quadraticCurveTo(point.control.x, point.control.y, point.end.x, point.end.y);
    const next = points[(index + 1) % points.length];
    shape.lineTo(next.start.x, next.start.y);
  });
  shape.closePath();
  return shape;
}

export function HeroThreeScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        stencil: false,
      });
    } catch {
      host.dataset.webgl = "unavailable";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(Math.max(host.clientWidth, 1), Math.max(host.clientHeight, 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const environmentTarget = pmrem.fromScene(roomEnvironment, 0.04);
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    scene.environment = environmentTarget.texture;
    const camera = new THREE.PerspectiveCamera(32, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 60);
    camera.position.set(0, 0, 6.8);

    scene.add(new THREE.AmbientLight(0xcbd7ff, 1.05));
    const lights = [
      { color: 0xffbd83, intensity: 115, position: [2.8, 2.2, 3.4] as const },
      { color: 0x35eaff, intensity: 125, position: [-2.8, -1.2, 2.8] as const },
      { color: 0xc06cff, intensity: 105, position: [0.2, 3, -2.4] as const },
      { color: 0x8cffd9, intensity: 65, position: [2.1, -2.4, -1.2] as const },
    ];
    lights.forEach((light) => {
      const point = new THREE.PointLight(light.color, light.intensity, 14, 1.8);
      point.position.set(...light.position);
      scene.add(point);
    });

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const materials = [
      new THREE.MeshPhysicalMaterial({
        color: 0x9b62ff, metalness: 0.58, roughness: 0.16, transmission: 0.16,
        thickness: 1.4, clearcoat: 1, clearcoatRoughness: 0.045,
        iridescence: 1, iridescenceIOR: 1.85, iridescenceThicknessRange: [180, 720],
        emissive: 0x32105f, emissiveIntensity: 0.2,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x31d9e9, metalness: 0.56, roughness: 0.14, transmission: 0.2,
        thickness: 1.2, clearcoat: 1, clearcoatRoughness: 0.05,
        iridescence: 1, iridescenceThicknessRange: [160, 640],
        emissive: 0x063c48, emissiveIntensity: 0.16,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xffa06b, metalness: 0.62, roughness: 0.17, transmission: 0.12,
        thickness: 1, clearcoat: 1, clearcoatRoughness: 0.06,
        iridescence: 0.85, emissive: 0x4a1b08, emissiveIntensity: 0.15,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x62e7c5, metalness: 0.55, roughness: 0.14, transmission: 0.18,
        thickness: 1.3, clearcoat: 1, clearcoatRoughness: 0.05,
        iridescence: 1, emissive: 0x063e32, emissiveIntensity: 0.15,
      }),
    ];

    // Smooth central glass body gives the composition one clear silhouette.
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x55258f,
      metalness: 0.42,
      roughness: 0.13,
      transmission: 0.24,
      thickness: 2,
      clearcoat: 1,
      clearcoatRoughness: 0.035,
      iridescence: 1,
      iridescenceIOR: 1.9,
      iridescenceThicknessRange: [220, 760],
      emissive: 0x210b3d,
      emissiveIntensity: 0.24,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.91, 3), coreMaterial);
    core.scale.set(1, 1.03, 0.92);
    sculpture.add(core);

    // Rounded, beveled glass panels are layered around the core, not sharp tetrahedra.
    const panelShape = roundedTriangle(1.04);
    const panelGeometry = new THREE.ExtrudeGeometry(panelShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.075,
      bevelThickness: 0.085,
      curveSegments: 18,
    });
    panelGeometry.computeBoundingBox();
    panelGeometry.center();

    const panels = [
      { position: [-0.48, 0.48, 0.44], rotation: [-0.34, 0.08, -0.48], scale: 0.83, material: 1 },
      { position: [0.52, 0.34, 0.22], rotation: [0.32, 0.18, 2.48], scale: 0.78, material: 0 },
      { position: [-0.43, -0.48, 0.32], rotation: [0.08, 0.2, 3.42], scale: 0.82, material: 2 },
      { position: [0.48, -0.43, -0.16], rotation: [0.48, 0.1, 1.62], scale: 0.8, material: 3 },
    ] as const;

    panels.forEach((config) => {
      const panel = new THREE.Mesh(panelGeometry, materials[config.material]);
      panel.position.set(...config.position);
      panel.rotation.set(...config.rotation);
      panel.scale.setScalar(config.scale);
      sculpture.add(panel);
    });

    // Fine luminous seams add a crafted, machined finish without visual clutter.
    const seamMaterial = new THREE.MeshBasicMaterial({ color: 0xd7f7ff, transparent: true, opacity: 0.24 });
    const seam = new THREE.LineSegments(
      new THREE.EdgesGeometry(panelGeometry, 24),
      seamMaterial,
    );
    panels.forEach((config) => {
      const line = seam.clone();
      line.position.set(...config.position);
      line.rotation.set(...config.rotation);
      line.scale.setScalar(config.scale);
      sculpture.add(line);
    });

    const haloGroup = new THREE.Group();
    scene.add(haloGroup);
    [1.72, 1.91].forEach((radius, index) => {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.006, 8, 180),
        new THREE.MeshBasicMaterial({
          color: index === 0 ? 0x9c83d9 : 0x46cfc9,
          transparent: true,
          opacity: index === 0 ? 0.27 : 0.17,
        }),
      );
      halo.rotation.set(0.9 + index * 0.48, 0.32 + index * 0.7, -0.36);
      haloGroup.add(halo);
    });

    const dustGeometry = new THREE.BufferGeometry();
    const dustCount = 54;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let index = 0; index < dustCount; index++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.05 + Math.random() * 0.7;
      dustPositions[index * 3] = Math.cos(angle) * radius;
      dustPositions[index * 3 + 1] = (Math.random() - 0.5) * 4.2;
      dustPositions[index * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({ color: 0xb5a5dc, size: 0.012, transparent: true, opacity: 0.56 }),
    );
    scene.add(dust);

    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let frame = 0;
    let lastTime = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      targetY = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    };
    const onPointerLeave = () => { targetX = 0; targetY = 0; };
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const animate = (time: number) => {
      frame = window.requestAnimationFrame(animate);
      const elapsed = Math.min((time - (lastTime || time)) / 1000, 0.04);
      lastTime = time;
      smoothX += (targetX - smoothX) * 0.035;
      smoothY += (targetY - smoothY) * 0.035;
      if (!reducedMotion) {
        sculpture.rotation.y += elapsed * 0.16;
        sculpture.rotation.x += (smoothY * 0.1 - sculpture.rotation.x) * 0.025;
        sculpture.rotation.z += (smoothX * 0.055 - sculpture.rotation.z) * 0.025;
        sculpture.position.y = Math.sin(time * 0.00055) * 0.045;
        haloGroup.rotation.y += elapsed * 0.018;
        dust.rotation.y -= elapsed * 0.009;
      } else {
        sculpture.rotation.x = smoothY * 0.06;
        sculpture.rotation.y = smoothX * 0.06;
      }
      renderer.render(scene, camera);
    };
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      [...materials, coreMaterial].forEach((material) => material.dispose());
      environmentTarget.dispose();
      roomEnvironment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="hero-three-scene" aria-label="Slowly rotating iridescent glass sculpture" role="img" />;
}
