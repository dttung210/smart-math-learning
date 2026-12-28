import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { loadEquippedHero3D, type LoadedGlbActor } from './glbHeroEngine';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import type { AvatarGender } from '@/lib/wardrobeCatalog';
import { cn } from '@/lib/utils';

export type HeroStudioAction = 'idle' | 'attack' | 'ultimate' | 'greet' | 'hurt' | 'victory';

export interface HeroAvatar3DWebGLProps {
  gender?: AvatarGender;
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  auraId?: string;
  action?: HeroStudioAction;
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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const actionRef = useRef<HeroStudioAction>(action);
  actionRef.current = action;

  const [loadingModel, setLoadingModel] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const wardrobeState = { gender, hatId, outfitId, weaponId, auraId };
  const auraColorHex = resolveHeroAuraColor(wardrobeState);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    setLoadingModel(true);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      setLoadingModel(false);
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
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 1.15, 3.35);
    camera.lookAt(0, 0.92, 0);

    // 3-Point Bright Anime Studio Lighting + HemisphereLight
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.9);
    keyLight.position.set(3.2, 5.0, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x7dd3fc, 1.35, 14);
    fillLight.position.set(-3.0, 2.0, 2.8);
    scene.add(fillLight);

    const vfxThreeColor = new THREE.Color(auraColorHex);
    const rimLight = new THREE.PointLight(vfxThreeColor, 1.65, 14);
    rimLight.position.set(2.4, 2.6, -2.8);
    scene.add(rimLight);

    // Glowing 3D Pedestal + Soft Ground Shadow
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.12, 0.2, 28),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.55 })
    );
    pedestal.position.y = -0.1;
    scene.add(pedestal);

    const magicRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.032, 8, 40),
      new THREE.MeshBasicMaterial({ color: vfxThreeColor, transparent: true, opacity: 0.9 })
    );
    magicRing.rotation.x = Math.PI / 2;
    magicRing.position.y = 0.02;
    scene.add(magicRing);

    // 32 Floating 3D Energy Particles
    const pGeo = new THREE.OctahedronGeometry(0.045, 0);
    const pMat = new THREE.MeshBasicMaterial({ color: vfxThreeColor, transparent: true, opacity: 0.85 });
    const floatingParticles: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; y: number }[] = [];
    for (let i = 0; i < 32; i++) {
      const m = new THREE.Mesh(pGeo, pMat);
      const ang = (i / 32) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 0.72 + Math.random() * 0.65;
      const y = 0.1 + Math.random() * 2.0;
      m.position.set(Math.cos(ang) * radius, y, Math.sin(ang) * radius);
      scene.add(m);
      floatingParticles.push({ mesh: m, angle: ang, radius, speed: 0.45 + Math.random() * 0.5, y });
    }

    // Burst VFX on Attack / Ultimate / Equip
    const burstParticles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number }[] = [];
    const waves: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];

    const triggerSkillBurst = () => {
      rimLight.intensity = 3.8;
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.05, 8, 28),
        new THREE.MeshBasicMaterial({ color: vfxThreeColor, transparent: true, opacity: 0.95 })
      );
      wave.rotation.x = Math.PI / 2;
      wave.position.y = 0.2;
      scene.add(wave);
      waves.push({ mesh: wave, life: 0.52, maxLife: 0.52 });

      const bGeo = new THREE.OctahedronGeometry(0.06, 0);
      const bMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
      for (let i = 0; i < 40; i++) {
        const bm = new THREE.Mesh(bGeo, bMat);
        bm.position.set(0, 1.0, 0.2);
        scene.add(bm);
        burstParticles.push({
          mesh: bm,
          vx: (Math.random() - 0.5) * 5.2,
          vy: (Math.random() - 0.2) * 4.5,
          vz: (Math.random() - 0.5) * 5.2,
          life: 0.5 + Math.random() * 0.3,
        });
      }
    };

    // Load Real KayKit .glb Model
    let heroActor: LoadedGlbActor | null = null;
    loadEquippedHero3D({ gender, hatId, outfitId, weaponId, auraId })
      .then((actor) => {
        if (cancelled) {
          actor.dispose();
          return;
        }
        heroActor = actor;
        scene.add(actor.root);
        // Showcase Cheer / Attack on equip
        actor.playClip(actionRef.current !== 'idle' ? actionRef.current : 'victory');
        triggerSkillBurst();
        setLoadingModel(false);
      })
      .catch(() => {
        if (!cancelled) setLoadingModel(false);
      });

    // 360° Drag-to-Rotate Pointer Controls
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
      targetRotY += dx * 0.015;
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
    let lastAction: HeroStudioAction = actionRef.current;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const act = actionRef.current;

      if (act !== 'idle' && act !== lastAction && heroActor) {
        heroActor.playClip(act);
        triggerSkillBurst();
      }
      lastAction = act;
      rimLight.intensity = Math.max(1.5, rimLight.intensity - dt * 4.5);

      if (!dragging && act === 'idle') {
        targetRotY += 0.004;
      }
      currentRotY += (targetRotY - currentRotY) * 0.12;

      if (heroActor) {
        heroActor.root.rotation.y = currentRotY;
        heroActor.mixer.update(dt);
        heroActor.updateVisuals(t);
      }

      magicRing.rotation.z = t * 0.9;

      for (const fp of floatingParticles) {
        fp.y += fp.speed * dt;
        fp.angle += dt * 0.55;
        if (fp.y > 2.2) fp.y = 0.1;
        fp.mesh.position.set(Math.cos(fp.angle) * fp.radius, fp.y, Math.sin(fp.angle) * fp.radius);
        fp.mesh.rotation.y = t * 2.0;
      }

      for (let i = waves.length - 1; i >= 0; i--) {
        const sw = waves[i];
        sw.life -= dt;
        const pct = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.mesh.scale.setScalar(1 + pct * 2.8);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - pct);
        if (sw.life <= 0) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          (sw.mesh.material as THREE.Material).dispose();
          waves.splice(i, 1);
        }
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.life -= dt;
        bp.mesh.position.x += bp.vx * dt;
        bp.mesh.position.y += bp.vy * dt;
        bp.mesh.position.z += bp.vz * dt;
        bp.vy -= 8.0 * dt;
        if (bp.life <= 0) {
          scene.remove(bp.mesh);
          if (i === 0 || burstParticles.length <= 1) {
            bp.mesh.geometry.dispose();
            (bp.mesh.material as THREE.Material).dispose();
          }
          burstParticles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      if (heroActor) {
        scene.remove(heroActor.root);
        heroActor.dispose();
      }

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
  }, [gender, hatId, outfitId, weaponId, auraId, auraColorHex]);

  if (webglError) {
    return (
      <div
        className={cn(
          'flex h-full w-full items-center justify-center rounded-2xl bg-[#090E1C] px-4 text-center text-xs font-semibold text-amber-200',
          className
        )}
      >
        Trình duyệt không hỗ trợ WebGL 3D. Vui lòng bật tăng tốc phần cứng.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full w-full touch-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#090E1C] via-[#121C36] to-[#0B1224]',
        className
      )}
    >
      {loadingModel && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#090E1C]/65 backdrop-blur-xs">
          <span className="rounded-full border border-amber-400/40 bg-slate-900/90 px-3.5 py-1.5 text-xs font-bold text-amber-200 shadow">
            Đang nạp mô hình 3D...
          </span>
        </div>
      )}
    </div>
  );
}
