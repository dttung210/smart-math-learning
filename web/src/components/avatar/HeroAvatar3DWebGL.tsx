import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  resolveHeroAuraColor,
  resolveHeroStudioPortrait,
} from '@/lib/wardrobeStudioAssets';
import type { AvatarGender } from '@/lib/wardrobeCatalog';
import { cn } from '@/lib/utils';

export type HeroStudioAction = 'idle' | 'attack' | 'ultimate' | 'hurt' | 'victory';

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
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const actionRef = useRef<HeroStudioAction>(action);
  actionRef.current = action;

  const tiltTarget = useRef({ x: 0, y: 0 });
  const tiltCurr = useRef({ x: 0, y: 0 });
  const [webglError, setWebglError] = useState(false);

  const wardrobeState = { gender, hatId, outfitId, weaponId, auraId };
  const portraitSrc = resolveHeroStudioPortrait(wardrobeState);
  const auraColorHex = resolveHeroAuraColor(wardrobeState);

  useEffect(() => {
    const container = containerRef.current;
    const mount = canvasMountRef.current;
    if (!container || !mount) return;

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
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 1.15, 4.4);
    camera.lookAt(0, 0.35, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const vfxThreeColor = new THREE.Color(auraColorHex);
    const flashLight = new THREE.PointLight(vfxThreeColor, 1.4, 14);
    flashLight.position.set(0, 0.4, 2.2);
    scene.add(flashLight);

    // 1. Magic Circle Ring rotating beneath hero
    const magicGroup = new THREE.Group();
    magicGroup.position.set(0, -1.05, 0);
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.032, 8, 42),
      new THREE.MeshBasicMaterial({ color: vfxThreeColor, transparent: true, opacity: 0.88 })
    );
    outerRing.rotation.x = Math.PI / 2;

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.82, 0.02, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.72 })
    );
    innerRing.rotation.x = Math.PI / 2;
    magicGroup.add(outerRing, innerRing);
    scene.add(magicGroup);

    // 2. 36 Floating 3D Energy Particles rising around character
    const particleGeo = new THREE.OctahedronGeometry(0.055, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: vfxThreeColor,
      transparent: true,
      opacity: 0.85,
    });
    const floatingParticles: {
      mesh: THREE.Mesh;
      angle: number;
      radius: number;
      speed: number;
      y: number;
    }[] = [];

    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(particleGeo, particleMat);
      const ang = (i / 36) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 0.75 + Math.random() * 0.95;
      const y = -1.0 + Math.random() * 2.5;
      m.position.set(Math.cos(ang) * radius, y, Math.sin(ang) * radius);
      scene.add(m);
      floatingParticles.push({
        mesh: m,
        angle: ang,
        radius,
        speed: 0.45 + Math.random() * 0.55,
        y,
      });
    }

    // 3. Burst Particles & 3D Slash Wave on attack/ultimate/victory
    const burstParticles: {
      mesh: THREE.Mesh;
      vx: number;
      vy: number;
      vz: number;
      life: number;
    }[] = [];
    const slashWaves: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];

    const triggerSkillBurst = () => {
      flashLight.intensity = 3.8;
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.06, 8, 28, Math.PI * 1.15),
        new THREE.MeshBasicMaterial({ color: vfxThreeColor, transparent: true, opacity: 0.95 })
      );
      wave.position.set(0, 0.15, 0.8);
      wave.rotation.z = -Math.PI * 0.35;
      scene.add(wave);
      slashWaves.push({ mesh: wave, life: 0.55, maxLife: 0.55 });

      const bGeo = new THREE.OctahedronGeometry(0.065, 0);
      const bMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
      for (let i = 0; i < 48; i++) {
        const bm = new THREE.Mesh(bGeo, bMat);
        bm.position.set(0, 0.1, 0.6);
        scene.add(bm);
        burstParticles.push({
          mesh: bm,
          vx: (Math.random() - 0.5) * 6.0,
          vy: (Math.random() - 0.3) * 5.0,
          vz: (Math.random() - 0.5) * 4.0,
          life: 0.5 + Math.random() * 0.35,
        });
      }
    };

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
    let lastAction: HeroStudioAction = 'idle';
    let lungeTimer = 0;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const act = actionRef.current;

      if (act !== 'idle' && act !== lastAction) {
        triggerSkillBurst();
        lungeTimer = 0.42;
      }
      lastAction = act;
      lungeTimer = Math.max(0, lungeTimer - dt);
      flashLight.intensity = Math.max(1.4, flashLight.intensity - dt * 5.0);

      // 3D Parallax + Breathing on Portrait
      tiltCurr.current.x += (tiltTarget.current.x - tiltCurr.current.x) * 0.12;
      tiltCurr.current.y += (tiltTarget.current.y - tiltCurr.current.y) * 0.12;
      if (portraitWrapRef.current) {
        const px = tiltCurr.current.x;
        const py = tiltCurr.current.y;
        const bobY = Math.sin(t * 2.6) * 4;
        const lungeScale = lungeTimer > 0 ? 1.07 : 1.0;
        const lungeX = lungeTimer > 0 ? Math.sin((lungeTimer / 0.42) * Math.PI) * 14 : 0;
        portraitWrapRef.current.style.transform = `perspective(900px) translate3d(${lungeX.toFixed(1)}px, ${bobY.toFixed(1)}px, 0) rotateY(${(px * 12).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg) scale(${lungeScale})`;
      }

      // Rotate Magic Circle
      magicGroup.rotation.y = t * (lungeTimer > 0 ? 3.5 : 0.9);

      // Float 36 Energy Particles
      for (const fp of floatingParticles) {
        fp.y += fp.speed * dt;
        fp.angle += dt * 0.55;
        if (fp.y > 1.6) fp.y = -1.0;
        fp.mesh.position.set(
          Math.cos(fp.angle) * fp.radius,
          fp.y,
          Math.sin(fp.angle) * fp.radius
        );
        fp.mesh.rotation.y = t * 2.0;
      }

      // Update Slash Waves
      for (let i = slashWaves.length - 1; i >= 0; i--) {
        const sw = slashWaves[i];
        sw.life -= dt;
        const pct = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.mesh.scale.setScalar(1 + pct * 2.8);
        sw.mesh.rotation.z += dt * 8;
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - pct);
        if (sw.life <= 0) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          (sw.mesh.material as THREE.Material).dispose();
          slashWaves.splice(i, 1);
        }
      }

      // Update Burst Particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.life -= dt;
        bp.mesh.position.x += bp.vx * dt;
        bp.mesh.position.y += bp.vy * dt;
        bp.mesh.position.z += bp.vz * dt;
        bp.vy -= 7.5 * dt;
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
      cancelAnimationFrame(rafId);
      ro.disconnect();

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
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [auraColorHex]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        tiltTarget.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        tiltTarget.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }}
      onPointerLeave={() => {
        tiltTarget.current.x = 0;
        tiltTarget.current.y = 0;
      }}
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-[#090E1C]',
        className
      )}
    >
      {/* Subtle Ambient Aura Glow */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${auraColorHex}38 0%, transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Crisp 3D Studio Anime Portrait with Smooth Vignette Mask */}
      <div
        ref={portraitWrapRef}
        className="pointer-events-none relative z-10 flex h-[88%] w-[82%] items-center justify-center will-change-transform"
      >
        <img
          src={portraitSrc}
          alt="Nhân vật Anime 3D Studio"
          loading="eager"
          decoding="async"
          style={{
            maskImage: 'radial-gradient(ellipse 76% 84% at 50% 46%, black 60%, transparent 98%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 84% at 50% 46%, black 60%, transparent 98%)',
          }}
          className="h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
        />
      </div>

      {/* Three.js WebGL 3D Magic Ring + Particles + Slash Overlay */}
      {!webglError && (
        <div
          ref={canvasMountRef}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      )}
    </div>
  );
}
