import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import {
  getWardrobeItem,
  type StudentWardrobeState,
} from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';

export type GlbClipKind =
  | 'idle'
  | 'run'
  | 'attack'
  | 'ultimate'
  | 'hurt'
  | 'victory'
  | 'defeat';

export interface LoadedGlbActor {
  root: THREE.Object3D;
  mixer: THREE.AnimationMixer;
  clips: THREE.AnimationClip[];
  vfxColor: string;
  playClip: (kind: GlbClipKind) => void;
  updateVisuals: (t: number) => void;
  dispose: () => void;
}

const gltfLoader = new GLTFLoader();
const gltfCache = new Map<string, Promise<GLTF>>();

function loadGlbCached(url: string): Promise<GLTF> {
  let p = gltfCache.get(url);
  if (!p) {
    p = gltfLoader.loadAsync(url);
    gltfCache.set(url, p);
  }
  return p;
}

const OUTFIT_TO_GLB: Record<string, string> = {
  outfit_boy_uniform: '/models/kaykit/Knight.glb',
  outfit_boy_silver_armor: '/models/kaykit/Knight.glb',
  outfit_boy_galaxy_prince: '/models/kaykit/Knight.glb',

  outfit_boy_night_mage: '/models/kaykit/Mage.glb',
  outfit_girl_moon_mage: '/models/kaykit/Mage.glb',
  outfit_girl_starlight_princess: '/models/kaykit/Mage.glb',

  outfit_boy_thunder_warrior: '/models/kaykit/Barbarian.glb',
  outfit_boy_fire_dragon: '/models/kaykit/Barbarian.glb',

  outfit_girl_uniform: '/models/kaykit/Rogue.glb',
  outfit_girl_morning_star: '/models/kaykit/Rogue.glb',
  outfit_girl_sporty: '/models/kaykit/Rogue.glb',
  outfit_girl_ruby_warrior: '/models/kaykit/Rogue.glb',
  outfit_girl_jade_mermaid: '/models/kaykit/Rogue.glb',
  outfit_girl_phoenix_queen: '/models/kaykit/Rogue.glb',
  outfit_boy_neon_jacket: '/models/kaykit/Rogue.glb',
  outfit_boy_soccer_math: '/models/kaykit/Rogue.glb',
};

export function resolveHeroGlbUrl(
  wardrobe?: Partial<StudentWardrobeState> | null
): string {
  const outfitId = String(wardrobe?.outfitId || '').trim();
  if (OUTFIT_TO_GLB[outfitId]) {
    return OUTFIT_TO_GLB[outfitId];
  }
  return wardrobe?.gender === 'girl'
    ? '/models/kaykit/Rogue.glb'
    : '/models/kaykit/Knight.glb';
}

const DEFAULT_HIDDEN_MESHES = new Set([
  '1H_Sword',
  '2H_Sword',
  '1H_Sword_Offhand',
  '2H_Staff',
  '1H_Axe',
  '2H_Axe',
  '1H_Axe_Offhand',
  'Knife_Offhand',
  'Badge_Shield',
  'Rectangle_Shield',
  'Round_Shield',
  'Spike_Shield',
  'Barbarian_Round_Shield',
  'Knight_Helmet',
  'Mage_Hat',
  'Barbarian_Hat',
]);

function findBone(root: THREE.Object3D, names: string[]): THREE.Object3D | null {
  const lower = names.map((n) => n.toLowerCase());
  let exact: THREE.Object3D | null = null;
  let partial: THREE.Object3D | null = null;
  root.traverse((obj) => {
    if (exact) return;
    const n = obj.name.toLowerCase();
    if (lower.includes(n)) {
      exact = obj;
    } else if (!partial && lower.some((cand) => n.endsWith(cand) || n.includes(cand))) {
      partial = obj;
    }
  });
  return exact || partial;
}

function hexToNum(hex: string | undefined, fallback: number): number {
  if (!hex) return fallback;
  const n = parseInt(hex.replace('#', ''), 16);
  return Number.isFinite(n) ? n : fallback;
}

function buildHatMesh(
  hatId: string,
  color: number,
  accent: number
): THREE.Group | null {
  if (!hatId || hatId === 'hat_none') return null;
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.45 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });

  if (hatId === 'hat_boy_headband' || hatId === 'hat_girl_ribbon') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 8, 24), mat);
    band.rotation.x = Math.PI / 2.1;
    g.add(band);
    if (hatId === 'hat_girl_ribbon') {
      const bL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 8), mat);
      bL.rotation.z = Math.PI / 2.3;
      bL.position.set(-0.08, 0.16, 0.05);
      const bR = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 8), mat);
      bR.rotation.z = -Math.PI / 2.3;
      bR.position.set(0.08, 0.16, 0.05);
      g.add(bL, bR);
    }
  } else if (hatId === 'hat_boy_cap' || hatId === 'hat_girl_beret') {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      mat
    );
    g.add(dome);
    if (hatId === 'hat_boy_cap') {
      const visor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.24, 0.025, 12, 1, false, 0, Math.PI),
        mat
      );
      visor.rotation.y = -Math.PI / 2;
      visor.position.set(0, 0.02, 0.18);
      g.add(visor);
    } else {
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), glowMat);
      star.position.set(0.12, 0.2, 0.15);
      g.add(star);
    }
  } else if (hatId === 'hat_girl_cat_ears') {
    [-0.14, 0.14].forEach((cx, idx) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.2, 10), mat);
      ear.position.set(cx, 0.14, 0.02);
      ear.rotation.z = idx === 0 ? 0.28 : -0.28;
      g.add(ear);
    });
  } else if (hatId === 'hat_boy_knight_helm') {
    const crest = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.24, 6, 10), glowMat);
    crest.rotation.x = Math.PI / 2.1;
    crest.position.set(0, 0.14, -0.02);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 8, 20), mat);
    rim.rotation.x = Math.PI / 2;
    g.add(crest, rim);
  } else if (hatId === 'hat_boy_wizard') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.035, 20), mat);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.52, 14), mat);
    cone.position.y = 0.26;
    cone.rotation.z = -0.12;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), glowMat);
    star.position.set(0.1, 0.48, 0.06);
    g.add(brim, cone, star);
  } else if (
    hatId === 'hat_boy_prince_crown' ||
    hatId === 'hat_girl_princess_crown' ||
    hatId === 'hat_girl_moon_tiara'
  ) {
    const base = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.034, 8, 20), mat);
    base.rotation.x = Math.PI / 2;
    g.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.14, 6), mat);
      spike.position.set(Math.cos(a) * 0.19, 0.08, Math.sin(a) * 0.19);
      g.add(spike);
    }
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), glowMat);
    jewel.position.set(0, 0.1, 0.19);
    g.add(jewel);
  } else if (hatId === 'hat_boy_dragon_helm' || hatId === 'hat_girl_phoenix_crest') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.038, 8, 20), mat);
    band.rotation.x = Math.PI / 2;
    g.add(band);
    [-0.19, 0.19].forEach((hx, idx) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.34, 8), glowMat);
      horn.position.set(hx, 0.16, 0);
      horn.rotation.z = idx === 0 ? 0.42 : -0.42;
      g.add(horn);
    });
  }
  return g;
}

function buildWeaponMesh(
  weaponId: string,
  color: number,
  accent: number,
  tier: string
): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: tier === 'legend' ? 0.95 : tier === 'pro' ? 0.55 : 0.35,
    roughness: 0.22,
    metalness: 0.7,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 1.05,
    roughness: 0.15,
  });

  if (weaponId === 'weapon_leaf_bow' || weaponId === 'weapon_rose_bow') {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.035, 8, 20, Math.PI), mat);
    arc.rotation.z = -Math.PI / 2;
    arc.position.set(0, 0.1, 0.15);
    const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 6), glowMat);
    arrow.rotation.x = Math.PI / 2;
    arrow.position.set(0, 0.1, 0.2);
    g.add(arc, arrow);
  } else if (weaponId === 'weapon_magic_wand' || weaponId === 'weapon_octa_staff') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.035, 1.05, 8), mat);
    shaft.position.y = 0.35;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), glowMat);
    gem.position.y = 0.96;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 6, 18), glowMat);
    ring.position.y = 0.96;
    ring.rotation.x = Math.PI / 3;
    ring.name = 'spin_part';
    g.add(shaft, gem, ring);
  } else if (weaponId === 'weapon_thunder_hammer') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.85, 8), mat);
    shaft.position.y = 0.32;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.42, 10), mat);
    head.rotation.z = Math.PI / 2;
    head.position.y = 0.78;
    const shock = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 6, 18), glowMat);
    shock.position.y = 0.78;
    shock.name = 'spin_part';
    g.add(shaft, head, shock);
  } else if (weaponId === 'weapon_butterfly_fan') {
    const fan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.04, 0.035, 12, 1, false, -Math.PI * 0.4, Math.PI * 0.8),
      mat
    );
    fan.rotation.x = Math.PI / 2;
    fan.position.y = 0.28;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.022, 6, 14, Math.PI * 0.8), glowMat);
    rim.rotation.z = Math.PI * 0.1;
    rim.position.y = 0.28;
    g.add(fan, rim);
  } else {
    const isLong =
      weaponId === 'weapon_crystal_greatsword' ||
      weaponId === 'weapon_dragon_spear' ||
      weaponId === 'weapon_light_blade';
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), glowMat);
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 6, 12), glowMat);
    guard.rotation.x = Math.PI / 2;
    guard.position.y = 0.11;
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(isLong ? 0.085 : 0.065, isLong ? 0.96 : 0.68, 6),
      mat
    );
    blade.position.y = isLong ? 0.6 : 0.45;
    g.add(hilt, guard, blade);
  }

  g.rotation.set(Math.PI / 2, 0, 0);
  g.scale.setScalar(1.3);
  return g;
}

function buildAuraMesh(
  auraId: string,
  color: number,
  accent: number
): { group: THREE.Group; wings: { left: THREE.Object3D; right: THREE.Object3D } | null } {
  const group = new THREE.Group();
  if (!auraId || auraId === 'aura_none') return { group, wings: null };

  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.86,
    roughness: 0.2,
  });

  if (
    auraId === 'aura_angel_wings' ||
    auraId === 'aura_butterfly_wings' ||
    auraId === 'aura_phoenix_flame'
  ) {
    const wingGeo = new THREE.ConeGeometry(0.38, 0.88, 8);
    const left = new THREE.Mesh(wingGeo, mat);
    left.scale.set(0.9, 1.0, 0.14);
    left.position.set(-0.42, 0.15, -0.26);
    left.rotation.z = 0.75;

    const right = new THREE.Mesh(wingGeo, mat);
    right.scale.set(0.9, 1.0, 0.14);
    right.position.set(0.42, 0.15, -0.26);
    right.rotation.z = -0.75;

    group.add(left, right);
    return { group, wings: { left, right } };
  }

  if (auraId === 'aura_star_ring' || auraId === 'aura_galaxy_halo') {
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 8, 32), mat);
    r1.rotation.x = Math.PI / 2.6;
    group.add(r1);
    if (auraId === 'aura_galaxy_halo') {
      const r2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.025, 8, 32),
        new THREE.MeshBasicMaterial({ color: accent })
      );
      r2.rotation.y = Math.PI / 3;
      r2.rotation.x = -Math.PI / 3;
      group.add(r2);
    }
  } else if (auraId === 'aura_frost_ice') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), mat);
      shard.position.set(Math.cos(a) * 0.82, Math.sin(i) * 0.22, Math.sin(a) * 0.82);
      group.add(shard);
    }
  }

  return { group, wings: null };
}

function resolveClipName(kind: GlbClipKind, weaponId: string): string {
  switch (kind) {
    case 'run':
      return 'Running_A';
    case 'attack':
      if (weaponId === 'weapon_magic_wand' || weaponId === 'weapon_octa_staff') {
        return 'Spellcast_Shoot';
      }
      if (weaponId === 'weapon_leaf_bow' || weaponId === 'weapon_rose_bow') {
        return '2H_Ranged_Shoot';
      }
      if (
        weaponId === 'weapon_crystal_greatsword' ||
        weaponId === 'weapon_dragon_spear' ||
        weaponId === 'weapon_light_blade'
      ) {
        return '2H_Melee_Attack_Slice';
      }
      return '1H_Melee_Attack_Slice_Diagonal';
    case 'ultimate':
      return '2H_Melee_Attack_Spin';
    case 'hurt':
      return 'Hit_A';
    case 'victory':
      return 'Cheer';
    case 'defeat':
      return 'Death_A';
    case 'idle':
    default:
      return 'Idle';
  }
}

function createClipController(
  root: THREE.Object3D,
  clips: THREE.AnimationClip[],
  weaponId: string
) {
  const mixer = new THREE.AnimationMixer(root);
  const actionMap = new Map<string, THREE.AnimationAction>();
  let currentAction: THREE.AnimationAction | null = null;

  const getOrMakeAction = (name: string): THREE.AnimationAction | null => {
    if (actionMap.has(name)) return actionMap.get(name)!;
    const clip =
      THREE.AnimationClip.findByName(clips, name) ||
      clips.find((c) => c.name.toLowerCase().includes(name.toLowerCase())) ||
      null;
    if (!clip) return null;
    const act = mixer.clipAction(clip);
    actionMap.set(name, act);
    return act;
  };

  const playClip = (kind: GlbClipKind) => {
    const targetName = resolveClipName(kind, weaponId);
    const next = getOrMakeAction(targetName) || getOrMakeAction('Idle') || (clips[0] ? mixer.clipAction(clips[0]) : null);
    if (!next) return;

    const isOneShot = kind !== 'idle' && kind !== 'run';
    next.reset();
    next.setLoop(isOneShot ? THREE.LoopOnce : THREE.LoopRepeat, isOneShot ? 1 : Infinity);
    next.clampWhenFinished = kind === 'defeat';

    if (currentAction && currentAction !== next) {
      currentAction.crossFadeTo(next, 0.2, true);
    }
    next.play();
    currentAction = next;
  };

  const onFinished = (ev: { action: THREE.AnimationAction }) => {
    const defeatAct = actionMap.get('Death_A');
    if (defeatAct && ev.action === defeatAct) return;
    playClip('idle');
  };
  mixer.addEventListener('finished', onFinished);

  playClip('idle');

  return {
    mixer,
    playClip,
    cleanupMixer: () => {
      mixer.removeEventListener('finished', onFinished);
      mixer.stopAllAction();
    },
  };
}

export async function loadEquippedHero3D(
  wardrobe?: Partial<StudentWardrobeState> | null
): Promise<LoadedGlbActor> {
  const url = resolveHeroGlbUrl(wardrobe);
  const gltf = await loadGlbCached(url);
  const root = cloneSkinned(gltf.scene);

  const gender = wardrobe?.gender === 'girl' ? 'girl' : 'boy';
  const outfitId = wardrobe?.outfitId || (gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform');
  const hatId = wardrobe?.hatId || 'hat_none';
  const weaponId = wardrobe?.weaponId || 'weapon_wood_sword';
  const auraId = wardrobe?.auraId || 'aura_none';

  const outfitItem = getWardrobeItem(outfitId);
  const hatItem = getWardrobeItem(hatId);
  const weaponItem = getWardrobeItem(weaponId);
  const auraItem = getWardrobeItem(auraId);

  const isProOrLegend = outfitItem?.tier === 'pro' || outfitItem?.tier === 'legend';
  const outfitColor = new THREE.Color(outfitItem?.color || (gender === 'girl' ? '#EC4899' : '#0284C7'));
  const accentNum = hexToNum(outfitItem?.accent, 0xfbbf24);

  const customObjects: THREE.Object3D[] = [];
  const clonedMaterials: THREE.Material[] = [];

  // Hide default gear & tint PBR materials
  root.traverse((obj) => {
    if (DEFAULT_HIDDEN_MESHES.has(obj.name)) {
      obj.visible = false;
    }
    if (obj.name.endsWith('_Cape') || obj.name.includes('Cape')) {
      obj.visible = isProOrLegend;
    }

    const mesh = obj as THREE.Mesh;
    if ((mesh.isMesh || (mesh as THREE.SkinnedMesh).isSkinnedMesh) && mesh.material) {
      const cloneAndTint = (m: THREE.Material) => {
        const cm = m.clone();
        clonedMaterials.push(cm);
        if (cm instanceof THREE.MeshStandardMaterial) {
          cm.color.lerp(outfitColor, 0.55);
          if (isProOrLegend) {
            cm.metalness = Math.min(0.85, cm.metalness + 0.18);
            cm.emissive.copy(outfitColor).multiplyScalar(0.12);
          }
        }
        return cm;
      };
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map(cloneAndTint)
        : cloneAndTint(mesh.material);
    }
  });

  // Girl Layered Skirt on hips
  if (gender === 'girl' || outfitId.includes('girl')) {
    const hipsBone = findBone(root, ['hips', 'pelvis']);
    if (hipsBone) {
      const skirtGroup = new THREE.Group();
      const sMat = new THREE.MeshStandardMaterial({
        color: outfitColor,
        roughness: 0.45,
        metalness: isProOrLegend ? 0.35 : 0.1,
      });
      const tMat = new THREE.MeshStandardMaterial({
        color: accentNum,
        roughness: 0.3,
        metalness: 0.55,
      });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.42, 20, 1, true), sMat);
      cone.position.y = -0.1;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.025, 8, 24), tMat);
      trim.rotation.x = Math.PI / 2;
      trim.position.y = -0.3;
      skirtGroup.add(cone, trim);
      hipsBone.add(skirtGroup);
      customObjects.push(skirtGroup);
    }
  }

  // Pro/Legend Shoulder Pauldrons on upperarm.l & upperarm.r
  if (isProOrLegend) {
    const pMat = new THREE.MeshStandardMaterial({
      color: accentNum,
      roughness: 0.25,
      metalness: 0.75,
    });
    ['upperarm.l', 'upperarm.r'].forEach((bName) => {
      const armBone = findBone(root, [bName]);
      if (armBone) {
        const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), pMat);
        pauldron.scale.set(1.2, 0.8, 1.0);
        pauldron.position.y = 0.05;
        armBone.add(pauldron);
        customObjects.push(pauldron);
      }
    });
  }

  // Attach 3D Hat on head
  const headBone = findBone(root, ['head']);
  const hatMesh = buildHatMesh(
    hatId,
    hexToNum(hatItem?.color, 0xf59e0b),
    hexToNum(hatItem?.accent, 0x38bdf8)
  );
  if (headBone && hatMesh) {
    hatMesh.position.set(0, 0.58, 0);
    headBone.add(hatMesh);
    customObjects.push(hatMesh);
  }

  // Attach 3D Weapon on handslot.r
  const handR = findBone(root, ['handslot.r', 'hand.r']);
  const weaponMesh = buildWeaponMesh(
    weaponId,
    hexToNum(weaponItem?.color, 0xb45309),
    hexToNum(weaponItem?.accent, 0xfde68a),
    weaponItem?.tier || 'starter'
  );
  if (handR) {
    handR.add(weaponMesh);
    customObjects.push(weaponMesh);
  }

  // Attach 3D Aura / Wings on chest
  const chestBone = findBone(root, ['chest', 'spine']);
  const { group: auraGroup, wings } = buildAuraMesh(
    auraId,
    hexToNum(auraItem?.color, 0xfbbf24),
    hexToNum(auraItem?.accent, 0xfef08a)
  );
  if (chestBone) {
    chestBone.add(auraGroup);
    customObjects.push(auraGroup);
  }

  const { mixer, playClip, cleanupMixer } = createClipController(root, gltf.animations, weaponId);

  // Snap Hero feet cleanly to y = 0
  root.updateMatrixWorld(true);
  const heroBox = new THREE.Box3().setFromObject(root);
  if (Number.isFinite(heroBox.min.y)) {
    root.position.y = -heroBox.min.y;
  }

  const updateVisuals = (t: number) => {
    if (wings) {
      const flap = Math.sin(t * 4.5) * 0.25;
      wings.left.rotation.y = -0.25 + flap;
      wings.right.rotation.y = 0.25 - flap;
    }
    if (auraId === 'aura_star_ring' || auraId === 'aura_galaxy_halo' || auraId === 'aura_frost_ice') {
      auraGroup.rotation.y = t * 1.3;
    }
    weaponMesh.traverse((c) => {
      if (c.name === 'spin_part') c.rotation.y = t * 3.0;
    });
  };

  const dispose = () => {
    cleanupMixer();
    for (const obj of customObjects) {
      obj.parent?.remove(obj);
      obj.traverse((child) => {
        const m = child as THREE.Mesh;
        m.geometry?.dispose();
        if (m.material) {
          if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
          else m.material.dispose();
        }
      });
    }
    for (const m of clonedMaterials) m.dispose();
  };

  return {
    root,
    mixer,
    clips: gltf.animations,
    vfxColor: resolveHeroAuraColor(wardrobe),
    playClip,
    updateVisuals,
    dispose,
  };
}

const ENEMY_GLB_BY_STAGE: Record<1 | 2 | 3 | 4, string> = {
  1: '/models/kaykit/Skeleton_Minion.glb',
  2: '/models/kaykit/Skeleton_Rogue.glb',
  3: '/models/kaykit/Skeleton_Mage.glb',
  4: '/models/kaykit/Skeleton_Warrior.glb',
};

export async function loadEnemyGlb3D(
  stageNum: 1 | 2 | 3 | 4,
  gradeNum = 6
): Promise<LoadedGlbActor> {
  const url = ENEMY_GLB_BY_STAGE[stageNum] || ENEMY_GLB_BY_STAGE[1];
  const gltf = await loadGlbCached(url);
  const root = cloneSkinned(gltf.scene);

  const customObjects: THREE.Object3D[] = [];
  root.traverse((obj) => {
    if (DEFAULT_HIDDEN_MESHES.has(obj.name)) {
      obj.visible = false;
    }
  });

  // Attach glowing 3D Boss/Enemy Weapon to handslot.r
  const enemyHandR = findBone(root, ['handslot.r', 'hand.r']);
  if (enemyHandR) {
    const enemyWeaponId =
      stageNum === 1
        ? 'weapon_thunder_hammer'
        : stageNum === 2
          ? 'weapon_crystal_greatsword'
          : stageNum === 3
            ? 'weapon_octa_staff'
            : 'weapon_dragon_spear';
    const enemyWeaponColor =
      stageNum === 1 ? 0x10b981 : stageNum === 2 ? 0xfacc15 : stageNum === 3 ? 0xc084fc : 0xf43f5e;
    const enemyWeaponAccent =
      stageNum === 1 ? 0xfde047 : stageNum === 2 ? 0xfef08a : stageNum === 3 ? 0xe879f9 : 0xfbbf24;
    const ew = buildWeaponMesh(enemyWeaponId, enemyWeaponColor, enemyWeaponAccent, 'legend');
    if (stageNum === 4) {
      ew.scale.setScalar(1.45);
    }
    enemyHandR.add(ew);
    customObjects.push(ew);
  }

  if (stageNum === 4) {
    root.scale.setScalar(1.32);
    const bossAuraColor =
      gradeNum === 7 ? 0x10b981 : gradeNum === 8 ? 0xa855f7 : gradeNum === 9 ? 0xfbbf24 : 0xf43f5e;
    const bossRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.045, 8, 32),
      new THREE.MeshBasicMaterial({ color: bossAuraColor, transparent: true, opacity: 0.85 })
    );
    bossRing.rotation.x = Math.PI / 2;
    bossRing.position.y = 0.08;
    root.add(bossRing);
    customObjects.push(bossRing);
  }

  // Snap Enemy feet cleanly to y = 0
  root.updateMatrixWorld(true);
  const enemyBox = new THREE.Box3().setFromObject(root);
  if (Number.isFinite(enemyBox.min.y)) {
    root.position.y = -enemyBox.min.y;
  }

  const { mixer, playClip, cleanupMixer } = createClipController(root, gltf.animations, 'weapon_wood_sword');

  const updateVisuals = (t: number) => {
    for (const obj of customObjects) {
      obj.rotation.z = t * 1.4;
    }
  };

  const dispose = () => {
    cleanupMixer();
    for (const obj of customObjects) {
      obj.parent?.remove(obj);
      const m = obj as THREE.Mesh;
      m.geometry?.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
        else m.material.dispose();
      }
    }
  };

  return {
    root,
    mixer,
    clips: gltf.animations,
    vfxColor: stageNum === 4 ? '#F43F5E' : stageNum === 3 ? '#C084FC' : stageNum === 2 ? '#FACC15' : '#10B981',
    playClip,
    updateVisuals,
    dispose,
  };
}
