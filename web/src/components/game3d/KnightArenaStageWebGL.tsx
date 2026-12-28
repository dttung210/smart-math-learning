import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Stage3DProps } from './types';
import {
  createBossMesh3D,
  createHeroMesh3D,
  createHeroProjectile3D,
  type BossRig3D,
  type HeroClass3D,
} from './heroModels3D';

export default function KnightArenaStageWebGL(props: Stage3DProps) {
  const {
    stageNum,
    progress,
    currentStep,
    totalSteps,
    combo,
    bossHpPct = 100,
    lastEvent,
    eventSeq,
    shieldActive = false,
    freezeActive = false,
    doubleActive = false,
    heroClass = 'knight',
  } = props;

  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  const liveRef = useRef({
    progress,
    currentStep,
    totalSteps,
    combo,
    bossHpPct,
    lastEvent,
    eventSeq,
    shieldActive,
    freezeActive,
    doubleActive,
  });
  liveRef.current = {
    progress,
    currentStep,
    totalSteps,
    combo,
    bossHpPct,
    lastEvent,
    eventSeq,
    shieldActive,
    freezeActive,
    doubleActive,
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

    const width = Math.max(container.clientWidth || 640, 300);
    const height = Math.max(container.clientHeight || 220, 160);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);

    // Base Lights
    const ambient = new THREE.AmbientLight(0x99e2d8, 0.9);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff5db, 1.45);
    dirLight.position.set(5, 9, 6);
    scene.add(dirLight);

    const flashLight = new THREE.PointLight(0x38bdf8, 0, 18);
    flashLight.position.set(0, 2.5, 2.5);
    scene.add(flashLight);

    // Hero 3D
    const activeHeroClass: HeroClass3D = heroClass || 'knight';
    const heroRig = createHeroMesh3D(THREE, activeHeroClass);
    scene.add(heroRig.group);

    // Skill Auras attached to Hero
    const shieldSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    shieldSphere.position.y = 0.85;
    shieldSphere.visible = false;
    heroRig.group.add(shieldSphere);

    const doubleRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.04, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    doubleRing.rotation.x = Math.PI / 2;
    doubleRing.position.y = 0.12;
    doubleRing.visible = false;
    heroRig.group.add(doubleRing);

    // Stage-specific scene objects
    const bridgeTiles: THREE.Mesh[] = [];
    const gates: THREE.Group[] = [];
    const towerTorches: THREE.Mesh[] = [];
    let sealCrystal: THREE.Mesh | null = null;
    let bossRig: BossRig3D | null = null;

    if (stageNum === 1) {
      // Ải 1: Phá Ấn Cổ Ngữ & Ghép Cầu Pháo Đài 3D
      camera.position.set(0, 3.3, 9.2);
      camera.lookAt(0, 0.7, 0);

      const cliffMat = new THREE.MeshStandardMaterial({ color: 0x0f3d4c, roughness: 0.75, flatShading: true });
      const leftCliff = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.8), cliffMat);
      leftCliff.position.set(-4.6, -0.7, 0);
      const rightCliff = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.8), cliffMat);
      rightCliff.position.set(4.6, -0.7, 0);
      scene.add(leftCliff, rightCliff);

      // 8 Crystal Bridge Tiles
      for (let i = 0; i < 8; i++) {
        const tileMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          emissive: 0x000000,
          roughness: 0.35,
          flatShading: true,
        });
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 1.35), tileMat);
        tile.position.set(-2.6 + i * 0.74, -0.05, 0);
        scene.add(tile);
        bridgeTiles.push(tile);
      }

      // Ancient Rune Seal on Right Fortress
      sealCrystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.62, 0),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xd97706,
          emissiveIntensity: 0.7,
          flatShading: true,
        })
      );
      sealCrystal.position.set(4.6, 1.15, 0);
      scene.add(sealCrystal);

      heroRig.group.position.set(-4.3, 0.02, 0);
      heroRig.group.rotation.y = Math.PI / 2;
    } else if (stageNum === 2) {
      // Ải 2: Xung Phong Hành Lang Pháo Đài 3D
      camera.position.set(0, 2.2, 6.2);
      camera.lookAt(0, 0.9, -6);

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(5.2, 42),
        new THREE.MeshStandardMaterial({ color: 0x0b2a35, roughness: 0.7 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.z = -14;
      scene.add(floor);

      const gateMat = new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        emissive: 0x0f766e,
        emissiveIntensity: 0.6,
      });
      for (let i = 0; i < 8; i++) {
        const gate = new THREE.Group();
        const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.6, 0.24), gateMat);
        pillarL.position.set(-2.1, 1.3, 0);
        const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.6, 0.24), gateMat);
        pillarR.position.set(2.1, 1.3, 0);
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.24, 0.24), gateMat);
        topBar.position.set(0, 2.6, 0);
        gate.add(pillarL, pillarR, topBar);
        gate.position.z = -i * 4.5;
        scene.add(gate);
        gates.push(gate);
      }

      heroRig.group.position.set(0, 0.05, 1.6);
      heroRig.group.rotation.y = Math.PI;
    } else if (stageNum === 3) {
      // Ải 3: Chinh Phục 10 Tầng Tháp Hắc Ám 3D
      camera.position.set(0, 2.4, 7.6);
      camera.lookAt(0, 1.5, 0);

      const corePillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 12, 8),
        new THREE.MeshStandardMaterial({ color: 0x0f2e3a, roughness: 0.7, flatShading: true })
      );
      corePillar.position.y = 5.2;
      scene.add(corePillar);

      for (let f = 0; f < 10; f++) {
        const angle = f * 0.65;
        const y = f * 0.95 + 0.35;
        const plat = new THREE.Mesh(
          new THREE.CylinderGeometry(1.15, 1.0, 0.2, 6),
          new THREE.MeshStandardMaterial({
            color: f >= 7 ? 0x581c87 : f >= 4 ? 0x92400e : 0x0f766e,
            roughness: 0.5,
            flatShading: true,
          })
        );
        plat.position.set(Math.cos(angle) * 1.45, y, Math.sin(angle) * 1.45);
        scene.add(plat);

        const torch = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.18, 0),
          new THREE.MeshStandardMaterial({
            color: f >= 7 ? 0xc084fc : f >= 4 ? 0xfbbf24 : 0x34d399,
            emissive: f >= 7 ? 0x9333ea : f >= 4 ? 0xd97706 : 0x059669,
            emissiveIntensity: 0.65,
            flatShading: true,
          })
        );
        torch.position.set(Math.cos(angle) * 1.45, y + 0.45, Math.sin(angle) * 1.45);
        scene.add(torch);
        towerTorches.push(torch);
      }

      heroRig.group.position.set(1.45, 0.45, 0);
      heroRig.group.scale.setScalar(0.82);
    } else {
      // Ải 4: Đại Chiến Ngai Vàng Trùm Cuối 3D
      camera.position.set(0, 3.0, 8.8);
      camera.lookAt(0, 1.0, 0);

      const arenaFloor = new THREE.Mesh(
        new THREE.CylinderGeometry(5.2, 4.6, 0.45, 12),
        new THREE.MeshStandardMaterial({
          color: 0x2d0a1a,
          roughness: 0.55,
          metalness: 0.25,
          flatShading: true,
        })
      );
      arenaFloor.position.y = -0.24;
      scene.add(arenaFloor);

      const arenaRim = new THREE.Mesh(
        new THREE.TorusGeometry(5.0, 0.08, 8, 36),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.6 })
      );
      arenaRim.rotation.x = Math.PI / 2;
      arenaRim.position.y = 0.01;
      scene.add(arenaRim);

      heroRig.group.position.set(-2.7, 0.02, 0.2);
      heroRig.group.rotation.y = Math.PI / 2;

      bossRig = createBossMesh3D(THREE);
      bossRig.group.position.set(2.65, 0.02, -0.1);
      bossRig.group.rotation.y = -Math.PI / 2;
      scene.add(bossRig.group);
    }

    // Active projectiles list
    const projectiles: { mesh: THREE.Group; vx: number; vy: number; vz: number; life: number }[] = [];

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 260);
      const h = Math.max(Math.floor(entry.contentRect.height), 150);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let seenEventSeq = liveRef.current.eventSeq;
    let shakeTimer = 0;
    let bossHitTimer = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const live = liveRef.current;

      // Detect new event impulse
      if (live.eventSeq !== seenEventSeq) {
        seenEventSeq = live.eventSeq;
        if (live.lastEvent === 'correct') {
          flashLight.color.setHex(0x34d399);
          flashLight.intensity = 2.6;
          const proj = createHeroProjectile3D(THREE, activeHeroClass);
          proj.position.copy(heroRig.group.position).add(new THREE.Vector3(0.4, 0.95, 0));
          scene.add(proj);
          if (stageNum === 2) {
            projectiles.push({ mesh: proj, vx: 0, vy: 0, vz: -16, life: 0.7 });
          } else if (stageNum === 3) {
            projectiles.push({ mesh: proj, vx: -1.5, vy: 3.5, vz: 0, life: 0.55 });
          } else {
            projectiles.push({ mesh: proj, vx: 12.5, vy: 0.2, vz: 0, life: 0.65 });
          }
          if (stageNum === 4) bossHitTimer = 0.38;
        } else if (live.lastEvent === 'wrong') {
          flashLight.color.setHex(0xf43f5e);
          flashLight.intensity = 3.0;
          shakeTimer = 0.35;
          if (stageNum === 4 && bossRig) {
            const fb = new THREE.Group();
            const ball = new THREE.Mesh(
              new THREE.SphereGeometry(0.24, 10, 10),
              new THREE.MeshBasicMaterial({ color: 0xf43f5e })
            );
            fb.add(ball);
            fb.position.copy(bossRig.group.position).add(new THREE.Vector3(-0.5, 1.1, 0));
            scene.add(fb);
            projectiles.push({ mesh: fb, vx: -11, vy: 0, vz: 0, life: 0.65 });
          }
        }
      }

      flashLight.intensity = Math.max(0, flashLight.intensity - dt * 5.5);

      // Skill visuals
      shieldSphere.visible = Boolean(live.shieldActive);
      if (shieldSphere.visible) shieldSphere.rotation.y = t * 1.4;
      doubleRing.visible = Boolean(live.doubleActive);
      if (doubleRing.visible) doubleRing.rotation.z = t * 2.5;
      ambient.color.setHex(live.freezeActive ? 0x7dd3fc : 0x99e2d8);

      // Hero idle & weapon animation
      heroRig.auraRings.forEach((ring, i) => {
        ring.rotation.z = t * (i % 2 === 0 ? 1.8 : -2.1);
      });
      heroRig.crystalParts.forEach((part) => {
        part.rotation.y = t * 2.2;
      });
      heroRig.weaponGroup.position.y += Math.sin(t * 3) * 0.0012;

      // Stage-specific animations
      const pct = Math.max(0, Math.min(1, Number(live.progress || 0)));
      if (stageNum === 1) {
        const litCount = Math.round(pct * bridgeTiles.length);
        bridgeTiles.forEach((tile, idx) => {
          const mat = tile.material as THREE.MeshStandardMaterial;
          if (idx < litCount) {
            mat.color.setHex(0x10b981);
            mat.emissive.setHex(0x059669);
            mat.emissiveIntensity = 0.7;
            tile.position.y = Math.sin(t * 2 + idx * 0.5) * 0.03;
          } else {
            mat.color.setHex(0x1e293b);
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
            tile.position.y = -0.06;
          }
        });
        heroRig.group.position.x = -4.2 + pct * 6.4;
        if (sealCrystal) {
          sealCrystal.rotation.y = t * 1.5;
          sealCrystal.position.y = 1.15 + Math.sin(t * 2.2) * 0.1;
        }
      } else if (stageNum === 2) {
        const speed = 6 + Math.min(live.combo || 0, 8) * 1.6;
        gates.forEach((gate) => {
          gate.position.z += dt * speed;
          if (gate.position.z > 3.5) {
            gate.position.z -= 36;
          }
        });
        heroRig.group.position.y = 0.05 + Math.abs(Math.sin(t * 6)) * 0.09;
      } else if (stageNum === 3) {
        const floorFloat = Math.max(0, Math.min(9, pct * 9));
        const angle = floorFloat * 0.65;
        const targetY = floorFloat * 0.95 + 0.45;
        heroRig.group.position.x = Math.cos(angle) * 1.45;
        heroRig.group.position.z = Math.sin(angle) * 1.45;
        heroRig.group.position.y = targetY;
        heroRig.group.rotation.y = -angle;
        camera.position.y += (targetY + 1.8 - camera.position.y) * 0.08;
        camera.lookAt(0, targetY + 0.5, 0);
        towerTorches.forEach((torch, idx) => {
          torch.rotation.y = t * 2 + idx;
        });
      } else if (stageNum === 4 && bossRig) {
        bossRig.crownGroup.rotation.y = t * 1.6;
        bossRig.auraRing.rotation.z = -t * 1.2;
        const bossDead = (live.bossHpPct ?? 100) <= 0 || live.lastEvent === 'victory';
        if (bossDead) {
          bossRig.group.scale.lerp(new THREE.Vector3(0.05, 0.05, 0.05), 0.08);
          bossRig.group.rotation.y += dt * 6;
        } else {
          bossHitTimer = Math.max(0, bossHitTimer - dt);
          bossRig.group.position.x = 2.65 + (bossHitTimer > 0 ? Math.sin(t * 45) * 0.16 : 0);
          bossRig.group.position.y = 0.02 + Math.sin(t * 1.8) * 0.07;
        }
      }

      // Projectiles update
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.life -= dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.z += dt * 10;
        if (p.life <= 0) {
          scene.remove(p.mesh);
          p.mesh.traverse((child) => {
            const m = child as THREE.Mesh;
            m.geometry?.dispose();
            if (m.material) {
              if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
              else m.material.dispose();
            }
          });
          projectiles.splice(i, 1);
        }
      }

      // Camera shake on wrong answer
      if (shakeTimer > 0) {
        shakeTimer = Math.max(0, shakeTimer - dt);
        camera.position.x = Math.sin(t * 55) * 0.18;
      } else if (stageNum !== 3) {
        camera.position.x += (0 - camera.position.x) * 0.15;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();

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
  }, [stageNum, heroClass]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#07151B] px-4 text-center text-xs font-semibold text-teal-100">
        WebGL 3D không khả dụng trên trình duyệt này. Vui lòng chuyển sang chế độ 2D Mượt.
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#07151B] via-[#0B222C] to-[#0E2F3A]">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}
