import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface KnightFortressStageNode {
  stageNum: number;
  title: string;
  subtitle?: string;
  unlocked: boolean;
  completed: boolean;
  stars?: number;
}

export interface KnightFortressMapWebGLProps {
  stages: KnightFortressStageNode[];
  activeStageNum: number;
  bossName: string;
  chapterTitle: string;
  onSelectStage: (stageNum: number) => void;
  className?: string;
}

const ISLAND_COORDS: [number, number, number][] = [
  [-5.1, -0.25, 0.85],
  [-1.7, 0.1, -0.45],
  [1.75, 0.4, 0.55],
  [5.2, 0.65, -0.15],
];

export default function KnightFortressMapWebGL({
  stages,
  activeStageNum,
  bossName,
  chapterTitle,
  onSelectStage,
  className = '',
}: KnightFortressMapWebGLProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelectStage);
  onSelectRef.current = onSelectStage;

  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const [webglError, setWebglError] = useState(false);

  const stageSignature = stages
    .map((s) => `${s.stageNum}:${s.unlocked ? 1 : 0}:${s.completed ? 1 : 0}`)
    .join('|');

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

    const width = Math.max(container.clientWidth || 640, 320);
    const height = Math.max(container.clientHeight || 260, 220);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.2, 11.4);
    camera.lookAt(0, 0.35, 0);

    // Lighting
    const ambient = new THREE.AmbientLight(0x99e2d8, 0.95);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff6dc, 1.45);
    sun.position.set(6, 10, 7);
    scene.add(sun);

    const tealFill = new THREE.PointLight(0x2dd4bf, 1.4, 24);
    tealFill.position.set(-4.5, 3.2, 3.5);
    scene.add(tealFill);

    const bossLight = new THREE.PointLight(0xf43f5e, 1.9, 14);
    bossLight.position.set(5.2, 3.1, 1.8);
    scene.add(bossLight);

    // Ambient floating stars/particles
    const particleCount = 70;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = (Math.random() - 0.3) * 6.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x99f6e4,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const sortedStages = [...stages].sort((a, b) => a.stageNum - b.stageNum).slice(0, 4);
    const islandGroups: THREE.Group[] = [];
    const floatingCrystals: { mesh: THREE.Object3D; baseY: number; speed: number }[] = [];
    const bridgeMaterials: THREE.MeshStandardMaterial[] = [];

    sortedStages.forEach((st, idx) => {
      const coord = ISLAND_COORDS[idx] || [idx * 3 - 4.5, 0, 0];
      const isBoss = st.stageNum === 4;
      const scale = isBoss ? 1.32 : 1.0;

      const group = new THREE.Group();
      group.position.set(coord[0], coord[1], coord[2]);
      group.scale.setScalar(scale);
      group.userData = { stageNum: st.stageNum, baseY: coord[1] };

      // Low-poly rock cone underneath
      const rockGeo = new THREE.ConeGeometry(1.12, 1.45, 7);
      const rockMat = new THREE.MeshStandardMaterial({
        color: isBoss ? 0x3b0d1e : 0x0e3b46,
        roughness: 0.78,
        metalness: 0.12,
        flatShading: true,
      });
      const rock = new THREE.Mesh(rockGeo, rockMat);
      rock.position.y = -0.85;
      rock.rotation.x = Math.PI;
      group.add(rock);

      // Top fortress deck
      const deckGeo = new THREE.CylinderGeometry(1.18, 1.02, 0.28, 7);
      const deckMat = new THREE.MeshStandardMaterial({
        color: st.completed
          ? 0x065f46
          : isBoss
            ? st.unlocked
              ? 0x881337
              : 0x334155
            : st.unlocked
              ? 0x0f766e
              : 0x1e293b,
        roughness: 0.55,
        metalness: 0.2,
        flatShading: true,
      });
      const deck = new THREE.Mesh(deckGeo, deckMat);
      deck.position.y = 0;
      group.add(deck);

      // Active stage ring
      if (st.stageNum === activeStageNum) {
        const ringGeo = new THREE.RingGeometry(1.26, 1.42, 28);
        const ringMat = new THREE.MeshBasicMaterial({
          color: isBoss ? 0xfb7185 : 0xfbbf24,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.16;
        group.add(ring);
      }

      if (isBoss) {
        // 4 Ruby-Gold Throne Pillars
        const pillarGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.65, 6);
        const pillarMat = new THREE.MeshStandardMaterial({
          color: st.unlocked ? 0xf59e0b : 0x475569,
          emissive: st.unlocked ? 0x78350f : 0x000000,
          roughness: 0.35,
          metalness: 0.55,
        });
        const angles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (const ang of angles) {
          const pillar = new THREE.Mesh(pillarGeo, pillarMat);
          pillar.position.set(Math.cos(ang) * 0.72, 0.45, Math.sin(ang) * 0.72);
          group.add(pillar);
        }

        // Floating Boss Crown Crystal + Orbiting Ring
        const bossCrystalGeo = new THREE.OctahedronGeometry(0.46, 0);
        const bossCrystalMat = new THREE.MeshStandardMaterial({
          color: st.completed ? 0x10b981 : st.unlocked ? 0xf43f5e : 0x64748b,
          emissive: st.completed ? 0x059669 : st.unlocked ? 0xbe123c : 0x1e293b,
          emissiveIntensity: 0.75,
          roughness: 0.2,
          metalness: 0.4,
          flatShading: true,
        });
        const bossCrystal = new THREE.Mesh(bossCrystalGeo, bossCrystalMat);
        bossCrystal.position.y = 1.08;
        group.add(bossCrystal);
        floatingCrystals.push({ mesh: bossCrystal, baseY: 1.08, speed: 1.15 });

        const orbitGeo = new THREE.TorusGeometry(0.68, 0.045, 8, 28);
        const orbitMat = new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.55,
          metalness: 0.7,
          roughness: 0.25,
        });
        const orbit = new THREE.Mesh(orbitGeo, orbitMat);
        orbit.position.y = 1.08;
        orbit.rotation.x = Math.PI / 3;
        group.add(orbit);
        floatingCrystals.push({ mesh: orbit, baseY: 1.08, speed: -1.6 });
      } else {
        // Watchtower pedestal
        const towerGeo = new THREE.CylinderGeometry(0.26, 0.34, 0.52, 6);
        const towerMat = new THREE.MeshStandardMaterial({
          color: st.unlocked ? 0x115e59 : 0x334155,
          roughness: 0.5,
          metalness: 0.25,
          flatShading: true,
        });
        const tower = new THREE.Mesh(towerGeo, towerMat);
        tower.position.y = 0.4;
        group.add(tower);

        // Glowing Rune Crystal
        const runeGeo = new THREE.OctahedronGeometry(0.3, 0);
        const runeMat = new THREE.MeshStandardMaterial({
          color: st.completed ? 0x34d399 : st.unlocked ? 0xfbbf24 : 0x64748b,
          emissive: st.completed ? 0x059669 : st.unlocked ? 0xd97706 : 0x1e293b,
          emissiveIntensity: st.unlocked ? 0.65 : 0.15,
          roughness: 0.25,
          metalness: 0.35,
          flatShading: true,
        });
        const rune = new THREE.Mesh(runeGeo, runeMat);
        rune.position.y = 1.02;
        group.add(rune);
        floatingCrystals.push({ mesh: rune, baseY: 1.02, speed: 0.9 + idx * 0.18 });
      }

      scene.add(group);
      islandGroups.push(group);
    });

    // 3D Energy Bridges connecting Island 1 -> 2 -> 3 -> 4
    for (let i = 0; i < sortedStages.length - 1; i++) {
      const a = new THREE.Vector3(...ISLAND_COORDS[i]);
      const b = new THREE.Vector3(...ISLAND_COORDS[i + 1]);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dist = a.distanceTo(b);
      const activeBridge = sortedStages[i].completed || sortedStages[i + 1].unlocked;

      const bridgeGeo = new THREE.CylinderGeometry(0.065, 0.065, Math.max(dist - 1.75, 0.5), 8);
      const bridgeMat = new THREE.MeshStandardMaterial({
        color: sortedStages[i].completed ? 0x34d399 : activeBridge ? 0xfbbf24 : 0x334155,
        emissive: sortedStages[i].completed ? 0x059669 : activeBridge ? 0xb45309 : 0x000000,
        emissiveIntensity: activeBridge ? 0.7 : 0,
        transparent: true,
        opacity: activeBridge ? 0.92 : 0.4,
      });
      const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
      bridge.position.copy(mid);
      bridge.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        b.clone().sub(a).normalize()
      );
      scene.add(bridge);
      bridgeMaterials.push(bridgeMat);
    }

    // Raycaster & Camera Parallax
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    let targetCamX = 0;
    let targetCamY = 4.2;

    const findStageFromHit = (obj: THREE.Object3D | null): number | null => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (typeof cur.userData?.stageNum === 'number') {
          return cur.userData.stageNum as number;
        }
        cur = cur.parent;
      }
      return null;
    };

    const handlePointerMove = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      targetCamX = nx * 0.85;
      targetCamY = 4.2 + ny * 0.35;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(islandGroups, true);
      const hitStage = hits.length > 0 ? findStageFromHit(hits[0].object) : null;
      setHoveredStage(hitStage);
      renderer.domElement.style.cursor = hitStage ? 'pointer' : 'grab';
    };

    const handlePointerLeave = () => {
      targetCamX = 0;
      targetCamY = 4.2;
      setHoveredStage(null);
      renderer.domElement.style.cursor = 'default';
    };

    const handleClick = (ev: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(islandGroups, true);
      if (hits.length > 0) {
        const hitStage = findStageFromHit(hits[0].object);
        if (hitStage !== null) {
          onSelectRef.current(hitStage);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('click', handleClick);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 280);
      const h = Math.max(Math.floor(entry.contentRect.height), 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      islandGroups.forEach((grp, idx) => {
        const baseY = Number(grp.userData.baseY || 0);
        grp.position.y = baseY + Math.sin(t * 1.4 + idx * 1.2) * 0.085;
      });

      floatingCrystals.forEach((item) => {
        item.mesh.rotation.y = t * item.speed;
        item.mesh.position.y = item.baseY + Math.sin(t * 2.1 + item.speed) * 0.07;
      });

      bridgeMaterials.forEach((mat, idx) => {
        if (mat.emissiveIntensity > 0) {
          mat.emissiveIntensity = 0.55 + Math.sin(t * 3 - idx) * 0.22;
        }
      });

      particles.rotation.y = t * 0.03;

      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.lookAt(0, 0.35, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('click', handleClick);

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) {
          mesh.geometry.dispose();
        }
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
  }, [stageSignature, activeStageNum]);

  if (webglError) {
    return (
      <div
        className={`flex h-[240px] w-full items-center justify-center rounded-2xl border border-teal-500/30 bg-[#07151B] px-4 text-center text-xs font-semibold text-teal-100 sm:h-[280px] ${className}`}
      >
        Trình duyệt hiện tại không hỗ trợ WebGL 3D. Vui lòng chuyển sang chế độ 2D Mượt.
      </div>
    );
  }

  return (
    <div
      className={`relative h-[240px] w-full overflow-hidden rounded-2xl border border-teal-400/25 bg-gradient-to-b from-[#07151B] via-[#0B222C] to-[#0E2F3A] shadow-inner sm:h-[280px] ${className}`}
    >
      {/* Top-left Story & Boss HUD */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-2">
        <span className="rounded-lg border border-teal-400/30 bg-[#07151B]/80 px-2.5 py-1 text-[11px] font-bold text-teal-100 backdrop-blur-sm">
          🏰 {chapterTitle}
        </span>
        <span className="rounded-lg border border-rose-400/35 bg-rose-950/75 px-2.5 py-1 text-[11px] font-bold text-rose-200 backdrop-blur-sm">
          🐉 Trùm cuối: {bossName}
        </span>
      </div>

      {/* Top-right Interactive Hint */}
      <div className="pointer-events-none absolute right-3 top-3 z-10 hidden rounded-lg border border-amber-400/30 bg-[#07151B]/75 px-2.5 py-1 text-[10px] font-semibold text-amber-200 backdrop-blur-sm sm:block">
        {hoveredStage ? `Bấm để chọn Ải ${hoveredStage}` : 'Rê chuột xoay góc nhìn • Bấm trực tiếp vào Đảo 3D'}
      </div>

      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Bottom Interactive Stage Pills */}
      <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 z-10 flex flex-wrap items-center justify-center gap-1.5 px-3">
        {stages.map((st) => {
          const active = st.stageNum === activeStageNum;
          const hovered = st.stageNum === hoveredStage;
          return (
            <button
              key={`webgl-pill-${st.stageNum}`}
              type="button"
              onClick={() => onSelectStage(st.stageNum)}
              className={`pointer-events-auto inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                active
                  ? st.stageNum === 4
                    ? 'border-rose-300 bg-rose-600/90 text-white shadow-md'
                    : 'border-amber-300 bg-amber-500/90 text-slate-950 shadow-md'
                  : hovered
                    ? 'border-teal-300 bg-teal-900/85 text-white'
                    : 'border-teal-500/30 bg-[#07151B]/80 text-teal-100 hover:border-teal-300/60'
              }`}
            >
              <span>{st.stageNum === 4 ? '👑' : '🏰'}</span>
              <span>Ải {st.stageNum}</span>
              {st.completed && <span className="text-emerald-300">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
