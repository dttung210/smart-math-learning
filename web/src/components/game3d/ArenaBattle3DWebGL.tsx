import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  loadEnemyGlb3D,
  loadEquippedHero3D,
  type LoadedGlbActor,
} from '@/components/avatar/glbHeroEngine';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import type { HeroStudioAction } from '@/components/avatar/HeroAvatar3DWebGL';
import type { EnemyState } from './CartoonEnemySprite';
import { buildZoneArchitecture3D } from './IdleRpgArchitecture3D';

export interface ArenaBattle3DWebGLProps {
  stageNum: 1 | 2 | 3 | 4;
  gradeNum?: number;
  wardrobe?: StudentWardrobeState | null;
  heroAction: HeroStudioAction | 'defeat';
  enemyState: EnemyState;
  combo: number;
  progress: number;
  vfxTriggerKey: number;
  className?: string;
}

export default function ArenaBattle3DWebGL({
  stageNum,
  gradeNum = 6,
  wardrobe,
  heroAction,
  enemyState,
  combo,
  progress,
  vfxTriggerKey,
  className = '',
}: ArenaBattle3DWebGLProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [loadingActors, setLoadingActors] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const vfxColorHex = resolveHeroAuraColor(wardrobe);
  const wardrobeSig = `${wardrobe?.gender || 'boy'}|${wardrobe?.hatId || 'hat_none'}|${wardrobe?.outfitId || 'outfit_boy_uniform'}|${wardrobe?.weaponId || 'weapon_wood_sword'}|${wardrobe?.auraId || 'aura_none'}`;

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

    let cancelled = false;
    setLoadingActors(true);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      setLoadingActors(false);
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
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);

    // Bright 3-Point Studio + Hemisphere Lighting for clear 3D GLB faces & gear
    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x0f172a, 1.1);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.75);
    keyLight.position.set(3.5, 8, 6.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.4, 18);
    rimLight.position.set(-3.5, 3.2, -2.5);
    scene.add(rimLight);

    const flashLight = new THREE.PointLight(0xfbbf24, 0, 20);
    flashLight.position.set(0, 1.6, 2.5);
    scene.add(flashLight);

    // ================= 4 REAL 3D ARCHITECTURAL ENVIRONMENTS =================
    camera.position.set(-1.35, 2.35, 7.1);
    camera.lookAt(0, 0.95, 0);
    const arch = buildZoneArchitecture3D(stageNum);
    scene.add(arch.group);

    // ================= LOAD REAL ANIME HERO & SKELETON BOSS .GLB =================
    let heroActor: LoadedGlbActor | null = null;
    let enemyActor: LoadedGlbActor | null = null;
    let autoRunActive = true;

    Promise.all([loadEquippedHero3D(wardrobe), loadEnemyGlb3D(stageNum, gradeNum)])
      .then(([hActor, eActor]) => {
        if (cancelled) {
          hActor.dispose();
          eActor.dispose();
          return;
        }
        heroActor = hActor;
        heroActor.root.position.set(-4.0, 0, 0.25);
        heroActor.root.rotation.y = Math.PI / 2.2;
        heroActor.root.scale.setScalar(1.08);
        heroActor.root.updateMatrixWorld(true);
        const hBox = new THREE.Box3().setFromObject(heroActor.root);
        if (Number.isFinite(hBox.min.y)) heroActor.root.position.y = -hBox.min.y;
        heroActor.playClip('run');
        scene.add(heroActor.root);

        enemyActor = eActor;
        enemyActor.root.position.set(2.15, 0, 0.25);
        enemyActor.root.rotation.y = -Math.PI / 2.2;
        if (stageNum < 4) {
          enemyActor.root.scale.setScalar(1.05);
        }
        enemyActor.root.updateMatrixWorld(true);
        const eBox = new THREE.Box3().setFromObject(enemyActor.root);
        if (Number.isFinite(eBox.min.y)) enemyActor.root.position.y = -eBox.min.y;
        scene.add(enemyActor.root);

        setLoadingActors(false);
      })
      .catch(() => {
        if (!cancelled) setLoadingActors(false);
      });

    // ================= 3D COMBAT VFX (PROJECTILES, SHOCKWAVES, PARTICLES) =================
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
          vy: 1.0 + Math.random() * 4.5,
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
    let heroAttackPhase: 'idle' | 'rush' | 'strike' | 'retreat' = 'idle';
    let heroPhaseTimer = 0;
    let enemyAttackPhase: 'idle' | 'rush' | 'retreat' = 'idle';
    let enemyPhaseTimer = 0;
    let camShakeTimer = 0;
    let camZoomTimer = 0;
    let victoryTriggered = false;
    let defeatTriggered = false;

    const baseCamZ = 6.2;
    const baseCamX = 0;
    const baseCamY = 2.05;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const live = liveRef.current;

      // Trigger 3D Skeletal Choreography & VFX
      if (live.vfxTriggerKey !== seenVfxKey) {
        seenVfxKey = live.vfxTriggerKey;
        if (live.heroAction === 'attack' || live.heroAction === 'ultimate') {
          const isUlt = live.heroAction === 'ultimate' || live.combo >= 3;
          heroAttackPhase = 'rush';
          heroPhaseTimer = 0.22;
          if (isUlt) {
            camZoomTimer = 0.7;
            camShakeTimer = 0.35;
          }
          heroActor?.playClip('run');

          flashLight.color.set(live.vfxColorHex);
          flashLight.intensity = isUlt ? 3.8 : 2.2;

          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(isUlt ? 0.28 : 0.18, 12, 10),
            new THREE.MeshBasicMaterial({ color: live.vfxColorHex })
          );
          orb.position.set(-1.3, 1.05, 0.25);
          scene.add(orb);
          projectiles.push({ mesh: orb, vx: 13.5, life: 0.34 });

          spawnBurst3D(2.2, 1.15, 0.25, live.vfxColorHex, isUlt ? 48 : 32);
          enemyActor?.playClip('hurt');

          if (isUlt) {
            const wave = new THREE.Mesh(
              new THREE.TorusGeometry(0.55, 0.06, 8, 28),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.92 })
            );
            wave.position.set(2.1, 1.0, 0.35);
            scene.add(wave);
            shockwaves.push({ mesh: wave, life: 0.52, maxLife: 0.52 });
          }
        } else if (live.enemyState === 'attack') {
          enemyAttackPhase = 'rush';
          enemyPhaseTimer = 0.24;
          camShakeTimer = 0.42;
          enemyActor?.playClip('attack');

          flashLight.color.setHex(0xf43f5e);
          flashLight.intensity = 3.2;

          const fireball = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xf43f5e })
          );
          fireball.position.set(1.6, 1.05, 0.25);
          scene.add(fireball);
          projectiles.push({ mesh: fireball, vx: -13.0, life: 0.38 });

          spawnBurst3D(-2.2, 1.1, 0.25, '#F43F5E', 32);
          heroActor?.playClip('hurt');
        }
      }

      // Victory / Defeat Skeletal Clips
      if (!victoryTriggered && (live.heroAction === 'victory' || live.enemyState === 'defeated')) {
        victoryTriggered = true;
        heroActor?.playClip('victory');
        enemyActor?.playClip('defeat');
      }
      if (!defeatTriggered && live.heroAction === 'defeat') {
        defeatTriggered = true;
        heroActor?.playClip('defeat');
        enemyActor?.playClip('victory');
      }

      // Hero Idle RPG Auto-Run + Rush -> Strike -> Retreat State Machine
      if (heroActor) {
        if (heroAttackPhase === 'rush') {
          autoRunActive = false;
          heroPhaseTimer -= dt;
          heroActor.root.position.x = THREE.MathUtils.lerp(heroActor.root.position.x, -0.55, 0.25);
          if (heroPhaseTimer <= 0) {
            heroAttackPhase = 'strike';
            heroPhaseTimer = 0.45;
            const isUlt = live.heroAction === 'ultimate' || live.combo >= 3;
            heroActor.playClip(isUlt ? 'ultimate' : 'attack');
          }
        } else if (heroAttackPhase === 'strike') {
          heroPhaseTimer -= dt;
          if (heroPhaseTimer <= 0) {
            heroAttackPhase = 'retreat';
            heroPhaseTimer = 0.3;
          }
        } else if (heroAttackPhase === 'retreat') {
          heroPhaseTimer -= dt;
          heroActor.root.position.x = THREE.MathUtils.lerp(heroActor.root.position.x, -2.15, 0.18);
          if (heroPhaseTimer <= 0) {
            heroActor.root.position.x = -2.15;
            heroAttackPhase = 'idle';
          }
        } else if (autoRunActive) {
          heroActor.root.position.x += dt * 2.1;
          if (heroActor.root.position.x >= -2.15) {
            heroActor.root.position.x = -2.15;
            autoRunActive = false;
            heroActor.playClip('idle');
          }
        }
        heroActor.mixer.update(dt);
        heroActor.updateVisuals(t);
      }

      // Enemy Rush -> Retreat State Machine
      if (enemyActor) {
        if (enemyAttackPhase === 'rush') {
          enemyPhaseTimer -= dt;
          enemyActor.root.position.x = THREE.MathUtils.lerp(enemyActor.root.position.x, 0.65, 0.24);
          if (enemyPhaseTimer <= 0) {
            enemyAttackPhase = 'retreat';
            enemyPhaseTimer = 0.35;
          }
        } else if (enemyAttackPhase === 'retreat') {
          enemyPhaseTimer -= dt;
          enemyActor.root.position.x = THREE.MathUtils.lerp(enemyActor.root.position.x, 2.15, 0.18);
          if (enemyPhaseTimer <= 0) {
            enemyActor.root.position.x = 2.15;
            enemyAttackPhase = 'idle';
          }
        }
        enemyActor.mixer.update(dt);
        enemyActor.updateVisuals(t);
      }

      camShakeTimer = Math.max(0, camShakeTimer - dt);
      camZoomTimer = Math.max(0, camZoomTimer - dt);
      flashLight.intensity = Math.max(0, flashLight.intensity - dt * 5.2);

      // Update 3D Zone Architecture
      const pct = Math.max(0, Math.min(1, Number(live.progress || 0)));
      const isRunning = autoRunActive || heroAttackPhase === 'rush';
      arch.update(t, pct, live.combo || 0, isRunning);

      // Cinematic Camera Auto-Run Glide, Zoom & Shake
      const targetZ = camZoomTimer > 0 ? baseCamZ - 1.35 : baseCamZ;
      camera.position.z += (targetZ - camera.position.z) * 0.08;
      camera.position.y += (baseCamY - camera.position.y) * 0.08;
      const targetX = camShakeTimer > 0 ? baseCamX + Math.sin(t * 58) * 0.16 : baseCamX;
      camera.position.x += (targetX - camera.position.x) * (camShakeTimer > 0 ? 0.9 : 0.08);
      camera.lookAt(0, 0.95, 0);

      // Projectiles, Shockwaves, 3D Particles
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
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();

      if (heroActor) {
        scene.remove(heroActor.root);
        heroActor.dispose();
      }
      if (enemyActor) {
        scene.remove(enemyActor.root);
        enemyActor.dispose();
      }
      scene.remove(arch.group);
      arch.dispose();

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
  }, [stageNum, gradeNum, wardrobeSig]);

  if (webglError) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
    >
      {loadingActors && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="rounded-full border border-amber-400/40 bg-slate-950/80 px-3 py-1 text-[11px] font-bold text-amber-200 shadow">
            Đang nạp đấu sĩ 3D...
          </span>
        </div>
      )}
    </div>
  );
}
