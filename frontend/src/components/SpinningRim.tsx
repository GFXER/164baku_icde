"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SpinningRim() {
  const mountRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });
  const rotationTarget = useRef({ x: 0.25, y: -0.35 });
  const autoSpin = useRef(true);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const scene = new THREE.Scene();
    const width = currentMount.clientWidth || 400;
    const height = currentMount.clientHeight || 400;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 4, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    currentMount.appendChild(renderer.domElement);

    // Premium brushed titanium silver
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.10,
      envMapIntensity: 1.8,
    });

    // Polished chrome lip
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf0f0f0,
      metalness: 1.0,
      roughness: 0.04,
      envMapIntensity: 2.2,
    });

    // Warm gold accent
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a574,
      metalness: 0.88,
      roughness: 0.12,
    });

    // Hub dark bronze
    const hubMat = new THREE.MeshStandardMaterial({
      color: 0x2d2520,
      metalness: 0.8,
      roughness: 0.18,
    });

    const rimObj = new THREE.Group();
    scene.add(rimObj);

    // Outer barrel
    const barrelGeo = new THREE.CylinderGeometry(5.2, 4.8, 3.0, 64, 1, true);
    barrelGeo.rotateX(Math.PI / 2);
    rimObj.add(new THREE.Mesh(barrelGeo, chromeMat));

    // Outer lip rings
    const lipGeo = new THREE.TorusGeometry(5.25, 0.18, 16, 64);
    const lipFront = new THREE.Mesh(lipGeo, goldMat);
    lipFront.position.z = 1.5;
    rimObj.add(lipFront);
    const lipBack = lipFront.clone();
    lipBack.position.z = -1.5;
    rimObj.add(lipBack);

    // Stepped inner lip
    const stepGeo = new THREE.TorusGeometry(4.85, 0.12, 12, 64);
    const stepLip = new THREE.Mesh(stepGeo, silverMat);
    stepLip.position.z = 1.2;
    rimObj.add(stepLip);

    // Hub
    const hubGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.4, 32);
    hubGeo.rotateX(Math.PI / 2);
    const hubMesh = new THREE.Mesh(hubGeo, hubMat);
    hubMesh.position.z = 0.6;
    rimObj.add(hubMesh);

    // Center cap — gold
    const capGeo = new THREE.CylinderGeometry(0.65, 0.7, 0.12, 32);
    capGeo.rotateX(Math.PI / 2);
    const capMesh = new THREE.Mesh(capGeo, goldMat);
    capMesh.position.z = 0.85;
    rimObj.add(capMesh);

    // 6 spokes — O.Z MAE style
    const spokeCount = 6;
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI * 2;
      const spokeGroup = new THREE.Group();

      const spokeGeo = new THREE.BoxGeometry(0.5, 3.2, 0.35);
      spokeGeo.translate(0, 2.6, 0);
      const spokeMesh = new THREE.Mesh(spokeGeo, silverMat);
      spokeMesh.position.z = 0.55;
      spokeGroup.add(spokeMesh);

      // Side bevels
      const bevelGeo = new THREE.BoxGeometry(0.15, 2.8, 0.25);
      bevelGeo.translate(0, 2.7, 0);
      const bL = new THREE.Mesh(bevelGeo, silverMat);
      bL.position.set(-0.28, 0, 0.55);
      spokeGroup.add(bL);
      const bR = bL.clone();
      bR.position.set(0.28, 0, 0.55);
      spokeGroup.add(bR);

      spokeGroup.rotation.z = angle;
      rimObj.add(spokeGroup);

      // Lug bolts — gold accent
      const lugAngle = angle + Math.PI / spokeCount;
      const lugGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.25, 6);
      lugGeo.rotateX(Math.PI / 2);
      const lugMesh = new THREE.Mesh(lugGeo, goldMat);
      lugMesh.position.set(Math.cos(lugAngle) * 1.05, Math.sin(lugAngle) * 1.05, 0.82);
      rimObj.add(lugMesh);
    }

    rimObj.rotation.x = 0.25;
    rimObj.rotation.y = -0.35;

    // Lighting — warm silver + gold tones
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 3.5);
    keyLight.position.set(10, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8ecae6, 1.8);
    fillLight.position.set(-10, -3, 8);
    scene.add(fillLight);

    const accentLight = new THREE.DirectionalLight(0xf97316, 1.5);
    accentLight.position.set(0, -10, -5);
    scene.add(accentLight);

    const shineLight = new THREE.PointLight(0xffffff, 2.5, 22);
    scene.add(shineLight);

    // Mouse interaction
    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      autoSpin.current = false;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = (e.clientX - prevMouse.current.x) * 0.008;
      const dy = (e.clientY - prevMouse.current.y) * 0.008;
      rotationTarget.current.y += dx;
      rotationTarget.current.x += dy;
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      isDragging.current = false;
      renderer.domElement.style.cursor = 'grab';
      // Resume auto-spin after 3 seconds
      setTimeout(() => { autoSpin.current = true; }, 3000);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerUp);
    renderer.domElement.style.cursor = 'grab';

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoSpin.current) {
        rotationTarget.current.y -= 0.004;
      }

      // Smooth lerp to target
      rimObj.rotation.x += (rotationTarget.current.x - rimObj.rotation.x) * 0.08;
      rimObj.rotation.y += (rotationTarget.current.y - rimObj.rotation.y) * 0.08;

      rimObj.position.y = Math.sin(t * 1.2) * 0.1;

      shineLight.position.set(Math.cos(t * 1.8) * 9, Math.sin(t * 1.8) * 9, 7);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth || 400;
      const h = currentMount.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerUp);
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) currentMount.removeChild(renderer.domElement);
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full h-[450px] relative flex items-center justify-center overflow-hidden group">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/40 via-black/10 to-transparent pointer-events-none" />
      <div ref={mountRef} className="w-full h-full max-w-lg z-10" />

      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-orange-500 uppercase font-bold">
            CHROME_ENGINE // ACTIVE
          </span>
        </div>
        <div className="text-[9px] font-mono text-zinc-500 mt-1">
          SHAPE: OZ_MAE_6H_1:64 <br />
          SHADER: TITANIUM_SILVER_GOLD
        </div>
      </div>

      <div className="absolute bottom-4 right-4 z-20 pointer-events-none text-right">
        <div className="text-xs font-mono text-white tracking-widest font-bold">BAKU PROTOTYPE LAB</div>
        <div className="text-[9px] font-mono text-orange-500">O.Z RACING MAE // 6-HOLE</div>
        <div className="text-[8px] font-mono text-zinc-600 mt-1">DRAG TO ROTATE</div>
      </div>
    </div>
  );
}
