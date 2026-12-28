import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildHeroRig3D, type HeroRigAction } from '@/components/avatar/heroRig3D';
import { buildEnemyRig3D, type EnemyRigState } from './enemyRig3D';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';

export interface ArenaBattle3DWebGLProps {
  stageNum: 1 | 2 | 3 | 4;
  gradeNum?: number;
  wardrobe?: StudentWardrobeState | null;
  heroAction: HeroRigAction;
  enemyState: EnemyStateAlias;
  combo: number;
  progress: number;
  vfxTriggerKey: number;
  className?: string;
}

type EnemyStateAlias = EnemyRigState;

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
  const [webglError, setWebglError] = useState(false);

  const liveRef = useRef({
    heroAction,
    enemyState,
    combo,
    progress,
    vfxTriggerKey,
  });
  liveRef.current = {
    heroAction,
    enemyState,
    combo,
    progress,
    vfxTriggerKey,
  };

  const wardrobeSig = `${wardrobe?.gender || 'boy'}|${wardrobe?.hatId || 'hat_none'}|${wardrobe?.outfitId || 'outfit_boy_uniform'}|${wardrobe?.weaponId || 'weapon_wood_sword'}|${wardrobe?.auraId || 'aura_none'}`;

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
    const height = Math.max(container.clientHeight || 320, 200);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(stageNum === 4 ? 0x1a060d : 0x071524, 0.042);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 2.35, 7.6);
    camera.lookAt(0, 1.0, 0);

    // 3-Point Dramatic Studio Lighting
    const ambient = new THREE.AmbientLight(0xcbd5e1, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.5);
    keyLight.position.set(4, 8, 6);
    scene.add(keyLight);

    const heroSpot = new THREE.PointLight(0x38bdf8, 1.4, 14);
    heroSpot.position.set(-2.5, 2.8, 2.2);
    scene.add(heroSpot);

    const enemySpot = new THREE.PointLight(
      stageNum === 4 ? 0xf43f5e : stageNum === 3 ? 0xc084fc : stageNum === 2 ? 0xfacc15 : 0x10b981,
      1.6,
      14
    );
    enemySpot.position.set(2.5, 2.8, 2.2);
    scene.add(enemySpot);

    const flashLight = new THREE.PointLight(0xfbbf24, 0, 16);
    flashLight.position.set(0, 2.2, 2.5);
    scene.add(flashLight);

    // Reflective 3D Arena Floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: stageNum === 4 ? 0x280814 : 0x0d1b2a,
      roughness: 0.28,
      metalness: 0.68,
    });
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.2, 0.3, 36), floorMat);
    floor.position.y = -0.15;
    scene.add(floor);

    const arenaRim = new THREE.Mesh(
      new THREE.TorusGeometry(5.4, 0.06, 8, 48),
      new THREE.MeshStandardMaterial({
        color: stageNum === 4 ? 0xf43f5e : 0xfbbf24,
        emissive: stageNum === 4 ? 0xbe123c : 0xb45309,
        emissiveIntensity: 0.65,
      })
    );
    arenaRim.rotation.x = Math.PI / 2;
    arenaRim.position.y = 0.01;
    scene.add(arenaRim);

    // Stage-Specific 3D Architectural Pillars / Rings
    const propsGroup = new THREE.Group();
    scene.add(propsGroup);
    const animatedProps: THREE.Object3D[] = [];

    const pillarColor =
      stageNum === 4 ? 0xf43f5e : stageNum === 3 ? 0xa855f7 : stageNum === 2 ? 0xfacc15 : 0x14b8a6;
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.4,
      metalness: 0.5,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: pillarColor,
      emissive: pillarColor,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });

    [-4.1, 4.1].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 3.2, 8), pillarMat);
      col.position.set(px, 1.6, -2.4);
      const topGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), crystalMat);
      topGem.position.set(px, 3.55, -2.4);
      propsGroup.add(col, topGem);
      animatedProps.push(topGem);
    });

    if (stageNum === 2) {
      const speedRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.05, 8, 32), crystalMat);
      speedRing.position.set(0, 1.5, -2.8);
      propsGroup.add(speedRing);
      animatedProps.push(speedRing);
    } else if (stageNum === 3) {
      const towerRing = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.06, 8, 36), crystalMat);
      towerRing.rotation.x = Math.PI / 2;
      towerRing.position.y = 0.3;
      propsGroup.add(towerRing);
      animatedProps.push(towerRing);
    }

    // Left: Student's Dressed 3D Hero
    const heroRig = buildHeroRig3D(THREE, {
      gender: wardrobe?.gender || 'boy',
      hatId: wardrobe?.hatId || 'hat_none',
      outfitId: wardrobe?.outfitId || (wardrobe?.gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform'),
      weaponId: wardrobe?.weaponId || 'weapon_wood_sword',
      auraId: wardrobe?.auraId || 'aura_none',
    });
    heroRig.group.position.set(-2.35, 0, 0.25);
    heroRig.group.rotation.y = Math.PI / 2.2;
    scene.add(heroRig.group);

    // Right: Stage Enemy / Boss 3D
    const enemyRig = buildEnemyRig3D(THREE, stageNum, gradeNum);
    enemyRig.group.position.set(2.35, 0, 0.25);
    enemyRig.group.rotation.y = -Math.PI / 2.2;
    scene.add(enemyRig.group);

    // 3D Projectiles, Shockwaves & 3D Particles
    const projectiles: { mesh: THREE.Mesh; vx: number; life: number }[] = [];
    const shockwaves: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];
    const particles3D: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number }[] = [];

    const spawnParticles3D = (x: number, y: number, z: number, colorHex: string, count = 24) => {
      const pGeo = new THREE.OctahedronGeometry(0.08, 0);
      const pMat = new THREE.MeshBasicMaterial({ color: colorHex });
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(pGeo, pMat);
        m.position.set(x, y, z);
        scene.add(m);
        particles3D.push({
          mesh: m,
          vx: (Math.random() - 0.5) * 6.5,
          vy: 1.2 + Math.random() * 4.2,
          vz: (Math.random() - 0.5) * 4.5,
          life: 0.55 + Math.random() * 0.3,
        });
      }
    };

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 260);
      const h = Math.max(Math.floor(entry.contentRect.height), 180);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let seenVfxKey = liveRef.current.vfxTriggerKey;
    let heroDashTimer = 0;
    let enemyDashTimer = 0;
    let camZoomTimer = 0;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const live = liveRef.current;

      // Trigger 3D combat VFX
      if (live.vfxTriggerKey !== seenVfxKey) {
        seenVfxKey = live.vfxTriggerKey;
        if (live.heroAction === 'attack' || live.heroAction === 'ultimate') {
          const isUlt = live.heroAction === 'ultimate' || live.combo >= 3;
          heroDashTimer = 0.45;
          if (isUlt) camZoomTimer = 0.65;
          flashLight.color.set(heroRig.vfxColor);
          flashLight.intensity = isUlt ? 3.2 : 2.0;

          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(isUlt ? 0.28 : 0.18, 12, 10),
            new THREE.MeshBasicMaterial({ color: heroRig.vfxColor })
          );
          orb.position.set(-1.5, 1.0, 0.25);
          scene.add(orb);
          projectiles.push({ mesh: orb, vx: 13.5, life: 0.4 });

          spawnParticles3D(2.2, 1.1, 0.25, heroRig.vfxColor, 24);

          if (isUlt) {
            const wave = new THREE.Mesh(
              new THREE.TorusGeometry(0.45, 0.05, 8, 24),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 })
            );
            wave.position.set(2.2, 1.0, 0.35);
            scene.add(wave);
            shockwaves.push({ mesh: wave, life: 0.48, maxLife: 0.48 });
          }
        } else if (live.enemyState === 'attack') {
          enemyDashTimer = 0.45;
          flashLight.color.setHex(0xf43f5e);
          flashLight.intensity = 2.8;

          const fireball = new THREE.Mesh(
            new THREE.SphereGeometry(0.22, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xf43f5e })
          );
          fireball.position.set(1.5, 1.05, 0.25);
          scene.add(fireball);
          projectiles.push({ mesh: fireball, vx: -13.0, life: 0.42 });

          spawnParticles3D(-2.2, 1.0, 0.25, '#F43F5E', 24);
        }
      }

      heroDashTimer = Math.max(0, heroDashTimer - dt);
      enemyDashTimer = Math.max(0, enemyDashTimer - dt);
      camZoomTimer = Math.max(0, camZoomTimer - dt);
      flashLight.intensity = Math.max(0, flashLight.intensity - dt * 5.0);

      // Hero & Enemy Dash Positions
      heroRig.group.position.x =
        -2.35 + (heroDashTimer > 0 ? Math.sin((heroDashTimer / 0.45) * Math.PI) * 1.1 : 0);
      enemyRig.group.position.x =
        2.35 - (enemyDashTimer > 0 ? Math.sin((enemyDashTimer / 0.45) * Math.PI) * 1.0 : 0);

      heroRig.animate(t, live.heroAction);
      enemyRig.animate(t, live.enemyState);

      // Stage 3 Tower Ring Elevation
      animatedProps.forEach((prop, idx) => {
        prop.rotation.y = t * (idx % 2 === 0 ? 1.2 : -1.2);
        if (stageNum === 3 && idx === 2) {
          prop.position.y = 0.3 + Math.max(0, Math.min(1, live.progress)) * 2.2;
        }
      });

      // Camera Cinematic Zoom on Combo >= 3 / Ultimate
      const targetZ = camZoomTimer > 0 ? 6.45 : 7.6;
      camera.position.z += (targetZ - camera.position.z) * 0.1;
      camera.lookAt(0, 1.0, 0);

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
        const pct = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.mesh.scale.setScalar(1 + pct * 3.8);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - pct);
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
  }, [stageNum, gradeNum, wardrobeSig]);

  if (webglError) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
    />
  );
}
