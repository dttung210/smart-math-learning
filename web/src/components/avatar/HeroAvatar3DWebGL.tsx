import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildHeroRig3D, type HeroRigAction } from './heroRig3D';
import type { AvatarGender } from '@/lib/wardrobeCatalog';
import { cn } from '@/lib/utils';

export interface HeroAvatar3DWebGLProps {
  gender?: AvatarGender;
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  auraId?: string;
  action?: HeroRigAction;
  className?: string;
}

export default function HeroAvatar3DWebGL({
  gender = 'boy',
  hatId = 'hat_none',
  outfitId = 'outfit_boy_uniform',
  weaponId = 'weapon_wood_sword',
  auraId = 'aura_none',
  action = 'idle',
  className = '',
}: HeroAvatar3DWebGLProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const actionRef = useRef<HeroRigAction>(action);
  actionRef.current = action;
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth || 300, 220);
    const height = Math.max(container.clientHeight || 280, 220);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 1.45, 4.1);
    camera.lookAt(0, 0.95, 0);

    // 3-Point Studio Lighting (Key + Fill + Rim)
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.6);
    keyLight.position.set(3.5, 5.5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 1.1, 14);
    fillLight.position.set(-3.2, 2.2, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xfbbf24, 1.25, 14);
    rimLight.position.set(2.4, 3.0, -3.2);
    scene.add(rimLight);

    // Glowing 3D Stone Pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.1, 0.22, 24),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.45,
        metalness: 0.55,
      })
    );
    pedestal.position.y = -0.11;
    scene.add(pedestal);

    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.98, 0.03, 8, 36),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xd97706,
        emissiveIntensity: 0.8,
      })
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = 0.01;
    scene.add(pedestalRing);

    // Build 3D Hero Rig
    const rig = buildHeroRig3D(THREE, {
      gender,
      hatId,
      outfitId,
      weaponId,
      auraId,
    });
    scene.add(rig.group);

    // 360-degree Drag-to-Rotate Pointer Controls
    let dragging = false;
    let lastX = 0;
    let targetRotY = 0.25;
    let currentRotY = 0.25;

    const onPointerDown = (ev: PointerEvent) => {
      dragging = true;
      lastX = ev.clientX;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onPointerMove = (ev: PointerEvent) => {
      if (!dragging) return;
      const dx = ev.clientX - lastX;
      lastX = ev.clientX;
      targetRotY += dx * 0.014;
    };
    const onPointerUp = () => {
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 200);
      const h = Math.max(Math.floor(entry.contentRect.height), 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();

      if (!dragging && actionRef.current === 'idle') {
        targetRotY += 0.0035;
      }
      currentRotY += (targetRotY - currentRotY) * 0.12;
      rig.group.rotation.y = currentRotY;
      rig.animate(t, actionRef.current);

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [gender, hatId, outfitId, weaponId, auraId]);

  if (webglError) {
    return (
      <div
        className={cn(
          'flex h-full w-full items-center justify-center rounded-2xl bg-slate-950 px-4 text-center text-xs font-semibold text-amber-200',
          className
        )}
      >
        Trình duyệt không hỗ trợ WebGL 3D. Vui lòng thử trên trình duyệt hỗ trợ tăng tốc phần cứng.
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={cn(
        'relative h-full w-full touch-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#16060A] via-[#2B0A13] to-[#0F172A]',
        className
      )}
    />
  );
}
