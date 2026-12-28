import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import type { HeroStudioAction } from '@/components/avatar/HeroAvatar3DWebGL';
import type { EnemyState } from './CartoonEnemySprite';

export interface ArenaBattle3DWebGLProps {
  stageNum: 1 | 2 | 3 | 4;
  gradeNum?: number;
  wardrobe?: StudentWardrobeState | null;
  heroAction: HeroStudioAction;
  enemyState: EnemyState;
  combo: number;
  progress: number;
  vfxTriggerKey: number;
  className?: string;
}

export default function ArenaBattle3DWebGL({
  stageNum,
  wardrobe,
  heroAction,
  enemyState,
  combo,
  progress,
  vfxTriggerKey,
  className = '',
}: ArenaBattle3DWebGLProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  const vfxColorHex = resolveHeroAuraColor(wardrobe);

  const liveRef = useRef({
    heroAction,
    enemyState,
    combo,
    progress,
    vfxTriggerKey,
    vfxColorHex,
  });
  liveRef.current = {
    heroAction,
    enemyState,
    combo,
    progress,
    vfxTriggerKey,
    vfxColorHex,
  };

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

    const width = Math.max(container.clientWidth || 720, 280);
    const height = Math.max(container.clientHeight || 260, 180);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);

    const ambient = new THREE.AmbientLight(0xe2e8f0, 0.9);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.4);
    dirLight.position.set(4, 8, 6);
    scene.add(dirLight);

    const flashLight = new THREE.PointLight(0xfbbf24, 0, 20);
    flashLight.position.set(0, 1.2, 2.5);
    scene.add(flashLight);

    // ================= STAGE-SPECIFIC 3D WEBGL ENVIRONMENTS =================
    const bridgeSlabs: THREE.Mesh[] = [];
    const floatingCrystals: { mesh: THREE.Mesh; baseY: number; speed: number }[] = [];
    const tunnelGates: THREE.Mesh[] = [];
    const speedStreaks: THREE.Mesh[] = [];
    const towerRings: THREE.Mesh[] = [];
    const starDrops: { mesh: THREE.Mesh; speed: number }[] = [];
    const lavaEmbers: { mesh: THREE.Mesh; vx: number; vy: number }[] = [];
    let bossRubyRing: THREE.Mesh | null = null;

    if (stageNum === 1) {
      // Ải 1 — Cầu Pha Lê: Các phiến đá pha lê 3D nổi trên vực xanh lam sáng dần theo progress
      camera.position.set(0, 2.4, 7.8);
      camera.lookAt(0, 0.1, 0);

      for (let i = 0; i < 8; i++) {
        const slabMat = new THREE.MeshStandardMaterial({
          color: 0x0f3d4c,
          emissive: 0x0284c7,
          emissiveIntensity: 0.15,
          roughness: 0.25,
          metalness: 0.4,
          transparent: true,
          opacity: 0.85,
        });
        const slab = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.14, 6), slabMat);
        slab.position.set(-2.65 + i * 0.76, -0.95, 0);
        scene.add(slab);
        bridgeSlabs.push(slab);
      }

      const cryGeo = new THREE.OctahedronGeometry(0.16, 0);
      const cryMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.9,
      });
      for (let i = 0; i < 12; i++) {
        const c = new THREE.Mesh(cryGeo, cryMat);
        const y = -0.4 + Math.random() * 2.2;
        c.position.set((Math.random() - 0.5) * 7.5, y, -1.5 - Math.random() * 2.5);
        scene.add(c);
        floatingCrystals.push({ mesh: c, baseY: y, speed: 0.8 + Math.random() * 1.1 });
      }
    } else if (stageNum === 2) {
      // Ải 2 — Đường Đua Hành Lang Sét: 10 cổng vòng điện vàng-tím lao liên tục về phía camera + vệt sáng tốc độ
      camera.position.set(0, 0.2, 4.5);
      camera.lookAt(0, 0.2, -12);

      for (let i = 0; i < 10; i++) {
        const isGold = i % 2 === 0;
        const gate = new THREE.Mesh(
          new THREE.TorusGeometry(2.6, 0.055, 8, 28),
          new THREE.MeshBasicMaterial({
            color: isGold ? 0xfacc15 : 0xa855f7,
            transparent: true,
            opacity: 0.78,
          })
        );
        gate.position.set(0, 0.2, -i * 3.4);
        scene.add(gate);
        tunnelGates.push(gate);
      }

      const streakGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.4, 6);
      streakGeo.rotateX(Math.PI / 2);
      const streakMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.7 });
      for (let i = 0; i < 18; i++) {
        const s = new THREE.Mesh(streakGeo, streakMat);
        s.position.set((Math.random() - 0.5) * 5.2, (Math.random() - 0.3) * 3.0, -Math.random() * 28);
        scene.add(s);
        speedStreaks.push(s);
      }
    } else if (stageNum === 3) {
      // Ải 3 — Tháp Xoắn Ốc 10 Tầng: Các vòng cao độ ngọc lục bảo/vàng xoay & hạt sao bay ngược xuống
      camera.position.set(0, 1.4, 7.6);
      camera.lookAt(0, 0.4, 0);

      for (let i = 0; i < 10; i++) {
        const isTop = i >= 7;
        const isMid = i >= 4 && i < 7;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(2.2 + (i % 2) * 0.35, 0.04, 8, 32),
          new THREE.MeshBasicMaterial({
            color: isTop ? 0xc084fc : isMid ? 0xfbbf24 : 0x10b981,
            transparent: true,
            opacity: 0.55,
          })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, -1.6 + i * 0.55, -1.4);
        scene.add(ring);
        towerRings.push(ring);
      }

      const starGeo = new THREE.OctahedronGeometry(0.075, 0);
      const starMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 });
      for (let i = 0; i < 28; i++) {
        const st = new THREE.Mesh(starGeo, starMat);
        st.position.set((Math.random() - 0.5) * 8.5, -2.0 + Math.random() * 5.5, -1.0 - Math.random() * 3.0);
        scene.add(st);
        starDrops.push({ mesh: st, speed: 1.4 + Math.random() * 1.8 });
      }
    } else {
      // Ải 4 — Đấu Trường Nham Thạch Trùm Cuối: Sàn dung nham đỏ-vàng, tàn lửa bay lên, vòng cổ ngữ ruby xoay
      camera.position.set(0, 2.0, 7.4);
      camera.lookAt(0, 0.2, 0);

      bossRubyRing = new THREE.Mesh(
        new THREE.TorusGeometry(3.2, 0.065, 8, 42),
        new THREE.MeshBasicMaterial({
          color: 0xf43f5e,
          transparent: true,
          opacity: 0.82,
        })
      );
      bossRubyRing.rotation.x = Math.PI / 2;
      bossRubyRing.position.set(0, -1.05, -0.5);
      scene.add(bossRubyRing);

      const emberGeo = new THREE.OctahedronGeometry(0.065, 0);
      for (let i = 0; i < 34; i++) {
        const emberMat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xfbbf24 : 0xf43f5e,
          transparent: true,
          opacity: 0.85,
        });
        const em = new THREE.Mesh(emberGeo, emberMat);
        em.position.set((Math.random() - 0.5) * 8.0, -1.4 + Math.random() * 3.8, (Math.random() - 0.5) * 3.5);
        scene.add(em);
        lavaEmbers.push({
          mesh: em,
          vx: (Math.random() - 0.5) * 0.45,
          vy: 0.9 + Math.random() * 1.4,
        });
      }
    }

    // ================= 3D COMBAT VFX (PROJECTILES, SHOCKWAVES, 32 PARTICLES) =================
    const projectiles: { mesh: THREE.Mesh; vx: number; life: number }[] = [];
    const shockwaves: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];
    const particles3D: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number }[] = [];

    const spawnBurst3D = (x: number, y: number, z: number, colorHex: string, count = 32) => {
      const pGeo = new THREE.OctahedronGeometry(0.075, 0);
      const pMat = new THREE.MeshBasicMaterial({ color: colorHex });
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(pGeo, pMat);
        m.position.set(x, y, z);
        scene.add(m);
        particles3D.push({
          mesh: m,
          vx: (Math.random() - 0.5) * 7.0,
          vy: 0.8 + Math.random() * 4.5,
          vz: (Math.random() - 0.5) * 4.5,
          life: 0.5 + Math.random() * 0.3,
        });
      }
    };

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 260);
      const h = Math.max(Math.floor(entry.contentRect.height), 160);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let seenVfxKey = liveRef.current.vfxTriggerKey;
    let camShakeTimer = 0;
    let camZoomTimer = 0;

    const baseCamZ = camera.position.z;
    const baseCamX = camera.position.x;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const live = liveRef.current;

      // Trigger 3D Combat VFX
      if (live.vfxTriggerKey !== seenVfxKey) {
        seenVfxKey = live.vfxTriggerKey;
        if (live.heroAction === 'attack' || live.heroAction === 'ultimate') {
          const isUlt = live.heroAction === 'ultimate' || live.combo >= 3;
          if (isUlt) {
            camZoomTimer = 0.65;
            camShakeTimer = 0.35;
          }
          flashLight.color.set(live.vfxColorHex);
          flashLight.intensity = isUlt ? 3.8 : 2.2;

          // Energy beam/orb from Left -> Right
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(isUlt ? 0.28 : 0.18, 12, 10),
            new THREE.MeshBasicMaterial({ color: live.vfxColorHex })
          );
          orb.position.set(-2.0, 0.15, 0.5);
          scene.add(orb);
          projectiles.push({ mesh: orb, vx: 14.5, life: 0.38 });

          spawnBurst3D(2.1, 0.2, 0.4, live.vfxColorHex, 32);

          if (isUlt) {
            const wave = new THREE.Mesh(
              new THREE.TorusGeometry(0.55, 0.06, 8, 28),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.92 })
            );
            wave.position.set(2.0, 0.2, 0.5);
            scene.add(wave);
            shockwaves.push({ mesh: wave, life: 0.52, maxLife: 0.52 });
          }
        } else if (live.enemyState === 'attack') {
          camShakeTimer = 0.42;
          flashLight.color.setHex(0xf43f5e);
          flashLight.intensity = 3.2;

          const fireball = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xf43f5e })
          );
          fireball.position.set(2.0, 0.2, 0.5);
          scene.add(fireball);
          projectiles.push({ mesh: fireball, vx: -14.0, life: 0.4 });

          spawnBurst3D(-2.1, 0.15, 0.4, '#F43F5E', 32);
        }
      }

      camShakeTimer = Math.max(0, camShakeTimer - dt);
      camZoomTimer = Math.max(0, camZoomTimer - dt);
      flashLight.intensity = Math.max(0, flashLight.intensity - dt * 5.2);

      // Update Stage-Specific 3D Elements
      const pct = Math.max(0, Math.min(1, Number(live.progress || 0)));

      if (stageNum === 1) {
        const litCount = Math.round(pct * bridgeSlabs.length);
        bridgeSlabs.forEach((slab, idx) => {
          const mat = slab.material as THREE.MeshStandardMaterial;
          if (idx < litCount) {
            mat.color.setHex(0x10b981);
            mat.emissive.setHex(0x34d399);
            mat.emissiveIntensity = 0.85;
            slab.position.y = -0.92 + Math.sin(t * 2.5 + idx * 0.5) * 0.04;
          } else {
            mat.color.setHex(0x0f3d4c);
            mat.emissive.setHex(0x0284c7);
            mat.emissiveIntensity = 0.15;
          }
        });
        floatingCrystals.forEach((fc, idx) => {
          fc.mesh.rotation.y = t * fc.speed;
          fc.mesh.position.y = fc.baseY + Math.sin(t * 1.8 + idx) * 0.14;
        });
      } else if (stageNum === 2) {
        const speed = 7.5 + Math.min(live.combo || 0, 8) * 1.8;
        tunnelGates.forEach((gate) => {
          gate.position.z += dt * speed;
          gate.rotation.z += dt * 0.8;
          if (gate.position.z > 4.2) gate.position.z -= 34;
        });
        speedStreaks.forEach((s) => {
          s.position.z += dt * speed * 1.5;
          if (s.position.z > 4.2) s.position.z -= 28;
        });
      } else if (stageNum === 3) {
        const activeTier = Math.round(pct * 9);
        towerRings.forEach((ring, idx) => {
          ring.rotation.z = t * (idx % 2 === 0 ? 1.1 : -1.1);
          const mat = ring.material as THREE.MeshBasicMaterial;
          mat.opacity = idx <= activeTier ? 0.92 : 0.25;
        });
        starDrops.forEach((sd) => {
          sd.mesh.position.y -= dt * sd.speed * (1 + pct * 0.8);
          sd.mesh.rotation.y = t * 2.4;
          if (sd.mesh.position.y < -2.2) sd.mesh.position.y = 3.2;
        });
      } else {
        if (bossRubyRing) {
          bossRubyRing.rotation.z = t * 1.3;
        }
        lavaEmbers.forEach((em) => {
          em.mesh.position.y += dt * em.vy;
          em.mesh.position.x += dt * em.vx;
          em.mesh.rotation.x += dt * 2.2;
          if (em.mesh.position.y > 2.4) {
            em.mesh.position.y = -1.4;
            em.mesh.position.x = (Math.random() - 0.5) * 8.0;
          }
        });
      }

      // Cinematic Camera Zoom & Shake
      const targetZ = camZoomTimer > 0 ? baseCamZ - 1.1 : baseCamZ;
      camera.position.z += (targetZ - camera.position.z) * 0.12;
      camera.position.x =
        camShakeTimer > 0 ? baseCamX + Math.sin(t * 58) * 0.16 : baseCamX;

      // Update Projectiles
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.life -= dt;
        p.mesh.position.x += p.vx * dt;
        if (p.life <= 0) {
          scene.remove(p.mesh);
          p.mesh.geometry.dispose();
          (p.mesh.material as THREE.Material).dispose();
          projectiles.splice(i, 1);
        }
      }

      // Update Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.life -= dt;
        const p = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.mesh.scale.setScalar(1 + p * 4.5);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - p);
        if (sw.life <= 0) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          (sw.mesh.material as THREE.Material).dispose();
          shockwaves.splice(i, 1);
        }
      }

      // Update 3D Particles
      for (let i = particles3D.length - 1; i >= 0; i--) {
        const pt = particles3D[i];
        pt.life -= dt;
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.z += pt.vz * dt;
        pt.vy -= 9.5 * dt;
        pt.mesh.rotation.x += dt * 8;
        if (pt.life <= 0) {
          scene.remove(pt.mesh);
          if (i === 0 || particles3D.length <= 1) {
            pt.mesh.geometry.dispose();
            (pt.mesh.material as THREE.Material).dispose();
          }
          particles3D.splice(i, 1);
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
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [stageNum]);

  if (webglError) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
    />
  );
}
