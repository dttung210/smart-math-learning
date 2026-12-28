import type * as THREEType from 'three';
import { getWardrobeItem, type AvatarGender } from '@/lib/wardrobeCatalog';

export type HeroRigAction = 'idle' | 'attack' | 'ultimate' | 'hurt' | 'victory';

export interface HeroRigConfig {
  gender: AvatarGender;
  hatId: string;
  outfitId: string;
  weaponId: string;
  auraId: string;
}

export interface HeroRigInstance {
  group: THREEType.Group;
  head: THREEType.Group;
  rightArm: THREEType.Group;
  leftArm: THREEType.Group;
  cape: THREEType.Object3D | null;
  wings: { left: THREEType.Object3D; right: THREEType.Object3D } | null;
  auraGroup: THREEType.Group;
  weaponGroup: THREEType.Group;
  vfxColor: string;
  animate: (t: number, action: HeroRigAction) => void;
}

function hexNum(hex: string | undefined, fallback: number): number {
  if (!hex) return fallback;
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return Number.isFinite(n) ? n : fallback;
}

export function buildHeroRig3D(
  THREE: typeof THREEType,
  config: HeroRigConfig
): HeroRigInstance {
  const { gender, hatId, outfitId, weaponId, auraId } = config;
  const outfitItem = getWardrobeItem(outfitId);
  const hatItem = getWardrobeItem(hatId);
  const weaponItem = getWardrobeItem(weaponId);
  const auraItem = getWardrobeItem(auraId);

  const mainColor = hexNum(outfitItem?.color, gender === 'girl' ? 0xec4899 : 0x0284c7);
  const accentColor = hexNum(outfitItem?.accent, 0xfbbf24);
  const vfxColor = weaponItem?.vfxColor || auraItem?.vfxColor || outfitItem?.vfxColor || '#38BDF8';
  const isProOrLegend = outfitItem?.tier === 'pro' || outfitItem?.tier === 'legend';
  const isLegend = outfitItem?.tier === 'legend';

  const group = new THREE.Group();
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  // Materials
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffdfc4,
    roughness: 0.6,
    metalness: 0.05,
  });
  const outfitMat = new THREE.MeshStandardMaterial({
    color: mainColor,
    roughness: isProOrLegend ? 0.32 : 0.55,
    metalness: isProOrLegend ? 0.45 : 0.12,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: isLegend ? accentColor : 0x000000,
    emissiveIntensity: isLegend ? 0.28 : 0,
    roughness: 0.28,
    metalness: 0.65,
  });
  const hairColor = gender === 'girl' ? 0x3b1f2b : 0x1e293b;
  const hairMat = new THREE.MeshStandardMaterial({
    color: hairColor,
    roughness: 0.65,
    metalness: 0.1,
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.3,
  });

  // ================= 1. LEGS & BOOTS =================
  const legGeo = new THREE.CapsuleGeometry(0.11, 0.26, 8, 12);
  const leftLeg = new THREE.Mesh(legGeo, bootMat);
  leftLeg.position.set(-0.16, 0.24, 0);
  const rightLeg = new THREE.Mesh(legGeo, bootMat);
  rightLeg.position.set(0.16, 0.24, 0);

  const bootTrimGeo = new THREE.TorusGeometry(0.12, 0.025, 8, 16);
  const trimL = new THREE.Mesh(bootTrimGeo, accentMat);
  trimL.rotation.x = Math.PI / 2;
  trimL.position.y = 0.14;
  leftLeg.add(trimL);
  const trimR = new THREE.Mesh(bootTrimGeo, accentMat);
  trimR.rotation.x = Math.PI / 2;
  trimR.position.y = 0.14;
  rightLeg.add(trimR);

  bodyRoot.add(leftLeg, rightLeg);

  // ================= 2. TORSO & OUTFIT (SKIRT vs ARMOR) =================
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.38, 10, 16), outfitMat);
  torso.position.y = 0.78;
  bodyRoot.add(torso);

  // Waist Belt
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.038, 8, 24), accentMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.62;
  bodyRoot.add(belt);

  if (gender === 'girl' || outfitId.startsWith('outfit_girl_')) {
    // Layered 3D Flared Skirt + Back Bow
    const skirt1 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.42, 24, 1, true), outfitMat);
    skirt1.position.y = 0.48;
    const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.028, 8, 24), accentMat);
    skirtTrim.rotation.x = Math.PI / 2;
    skirtTrim.position.y = 0.28;
    bodyRoot.add(skirt1, skirtTrim);

    if (isProOrLegend) {
      const skirt2 = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 24), accentMat);
      skirt2.position.y = 0.56;
      bodyRoot.add(skirt2);
    }

    // Back Ribbon Bow
    const bowGroup = new THREE.Group();
    const wingGeo = new THREE.ConeGeometry(0.09, 0.22, 8);
    const bL = new THREE.Mesh(wingGeo, accentMat);
    bL.rotation.z = Math.PI / 2.4;
    bL.position.x = -0.1;
    const bR = new THREE.Mesh(wingGeo, accentMat);
    bR.rotation.z = -Math.PI / 2.4;
    bR.position.x = 0.1;
    bowGroup.add(bL, bR);
    bowGroup.position.set(0, 0.62, -0.29);
    bodyRoot.add(bowGroup);
  } else {
    // Boy / Armor Chestplate + Metallic Pauldrons
    const chestPlate = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), accentMat);
    chestPlate.scale.set(1.05, 0.85, 0.55);
    chestPlate.position.set(0, 0.85, 0.16);
    bodyRoot.add(chestPlate);

    if (isProOrLegend) {
      const pauldronGeo = new THREE.SphereGeometry(0.18, 12, 10);
      const pL = new THREE.Mesh(pauldronGeo, accentMat);
      pL.scale.set(1.2, 0.8, 1.0);
      pL.position.set(-0.36, 1.02, 0);
      const pR = new THREE.Mesh(pauldronGeo, accentMat);
      pR.scale.set(1.2, 0.8, 1.0);
      pR.position.set(0.36, 1.02, 0);
      bodyRoot.add(pL, pR);
    }
  }

  // Flowing Cape for Pro/Legend Outfits
  let cape: THREEType.Object3D | null = null;
  if (isProOrLegend) {
    const capeGeo = new THREE.ConeGeometry(0.42, 0.92, 12);
    const capeMesh = new THREE.Mesh(capeGeo, outfitMat);
    capeMesh.scale.set(1.0, 1.0, 0.18);
    capeMesh.position.set(0, 0.62, -0.28);
    capeMesh.rotation.x = 0.18;
    bodyRoot.add(capeMesh);
    cape = capeMesh;
  }

  // ================= 3. HEAD, EYES & HAIR =================
  const head = new THREE.Group();
  head.position.y = 1.38;
  bodyRoot.add(head);

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.31, 20, 18), skinMat);
  head.add(headMesh);

  // Rosy Cheeks
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, roughness: 0.7 });
  const cheekGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const cheekL = new THREE.Mesh(cheekGeo, cheekMat);
  cheekL.scale.set(1.2, 0.7, 0.4);
  cheekL.position.set(-0.17, -0.05, 0.25);
  const cheekR = new THREE.Mesh(cheekGeo, cheekMat);
  cheekR.scale.set(1.2, 0.7, 0.4);
  cheekR.position.set(0.17, -0.05, 0.25);
  head.add(cheekL, cheekR);

  // Expressive 3D Eyes with Specular Glint
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  [-0.11, 0.11].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), eyeWhiteMat);
    eye.scale.set(0.95, 1.15, 0.55);
    eye.position.set(ex, 0.02, 0.265);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), pupilMat);
    pupil.position.set(0, 0, 0.032);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.015, 6, 6), eyeWhiteMat);
    glint.position.set(0.016, 0.018, 0.036);
    pupil.add(glint);
    eye.add(pupil);
    head.add(eye);
  });

  // Hair (Boy Dynamic Tufts vs Girl Long Flowing)
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.325, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.rotation.x = -0.22;
  head.add(hairCap);

  if (gender === 'girl') {
    const backHair = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.78, 14), hairMat);
    backHair.scale.set(1.0, 1.0, 0.55);
    backHair.position.set(0, -0.26, -0.16);
    head.add(backHair);

    [-0.25, 0.25].forEach((sx) => {
      const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.34, 6, 8), hairMat);
      sideLock.position.set(sx, -0.16, 0.12);
      head.add(sideLock);
    });
  } else {
    // Dynamic Spiky Tufts
    [-0.14, 0, 0.14].forEach((tx, i) => {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 8), hairMat);
      tuft.position.set(tx, 0.29, 0.14);
      tuft.rotation.x = 0.45;
      tuft.rotation.z = (i - 1) * -0.28;
      head.add(tuft);
    });
  }

  // ================= 4. HATS & HEADGEAR =================
  const hatColor = hexNum(hatItem?.color, 0xf59e0b);
  const hatAccent = hexNum(hatItem?.accent, 0x38bdf8);
  const hatMat = new THREE.MeshStandardMaterial({
    color: hatColor,
    roughness: 0.35,
    metalness: 0.45,
  });
  const hatGlowMat = new THREE.MeshStandardMaterial({
    color: hatAccent,
    emissive: hatAccent,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });

  if (hatId === 'hat_boy_headband' || hatId === 'hat_girl_ribbon') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 8, 24), hatMat);
    band.rotation.x = Math.PI / 2.2;
    band.position.y = 0.12;
    head.add(band);
    if (hatId === 'hat_girl_ribbon') {
      const bowL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 8), hatMat);
      bowL.rotation.z = Math.PI / 2.3;
      bowL.position.set(-0.08, 0.32, 0.08);
      const bowR = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 8), hatMat);
      bowR.rotation.z = -Math.PI / 2.3;
      bowR.position.set(0.08, 0.32, 0.08);
      head.add(bowL, bowR);
    }
  } else if (hatId === 'hat_boy_cap' || hatId === 'hat_girl_beret') {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      hatMat
    );
    dome.position.y = 0.1;
    dome.rotation.x = -0.15;
    head.add(dome);
    if (hatId === 'hat_boy_cap') {
      const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.03, 12, 1, false, 0, Math.PI), hatMat);
      visor.rotation.y = -Math.PI / 2;
      visor.position.set(0, 0.12, 0.24);
      head.add(visor);
    } else {
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), hatGlowMat);
      star.position.set(0.16, 0.32, 0.2);
      head.add(star);
    }
  } else if (hatId === 'hat_girl_cat_ears') {
    [-0.18, 0.18].forEach((cx, idx) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 10), hatMat);
      ear.position.set(cx, 0.34, 0.04);
      ear.rotation.z = idx === 0 ? 0.28 : -0.28;
      head.add(ear);
    });
  } else if (hatId === 'hat_boy_knight_helm') {
    const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.35, 0.38, 16), hatMat);
    helm.position.y = 0.14;
    const plume = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 6, 10), hatGlowMat);
    plume.rotation.x = Math.PI / 2.2;
    plume.position.set(0, 0.38, -0.02);
    head.add(helm, plume);
  } else if (hatId === 'hat_boy_wizard') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.04, 20), hatMat);
    brim.position.y = 0.22;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.62, 14), hatMat);
    cone.position.y = 0.52;
    cone.rotation.z = -0.12;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), hatGlowMat);
    star.position.set(0.12, 0.78, 0.08);
    head.add(brim, cone, star);
  } else if (
    hatId === 'hat_boy_prince_crown' ||
    hatId === 'hat_girl_princess_crown' ||
    hatId === 'hat_girl_moon_tiara'
  ) {
    const crownBase = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 8, 20), hatMat);
    crownBase.rotation.x = Math.PI / 2;
    crownBase.position.y = 0.32;
    head.add(crownBase);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), hatMat);
      spike.position.set(Math.cos(a) * 0.22, 0.4, Math.sin(a) * 0.22);
      head.add(spike);
    }
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), hatGlowMat);
    jewel.position.set(0, 0.42, 0.22);
    head.add(jewel);
  } else if (hatId === 'hat_boy_dragon_helm' || hatId === 'hat_girl_phoenix_crest') {
    const crest = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), hatMat);
    crest.position.y = 0.14;
    head.add(crest);
    [-0.24, 0.24].forEach((hx, idx) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.38, 8), hatGlowMat);
      horn.position.set(hx, 0.42, 0.02);
      horn.rotation.z = idx === 0 ? 0.42 : -0.42;
      head.add(horn);
    });
  }

  // ================= 5. ARMS & 3D WEAPON =================
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.34, 0.96, 0);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.28, 8, 10), outfitMat);
  leftSleeve.position.y = -0.14;
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), skinMat);
  leftHand.position.y = -0.32;
  leftArm.add(leftSleeve, leftHand);
  bodyRoot.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.34, 0.96, 0);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.28, 8, 10), outfitMat);
  rightSleeve.position.y = -0.14;
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), skinMat);
  rightHand.position.y = -0.32;
  rightArm.add(rightSleeve, rightHand);

  const weaponGroup = new THREE.Group();
  weaponGroup.position.set(0, -0.34, 0.1);
  rightArm.add(weaponGroup);
  bodyRoot.add(rightArm);

  // Build 3D Weapon
  const wColor = hexNum(weaponItem?.color, 0xb45309);
  const wAccent = hexNum(weaponItem?.accent, 0xfde68a);
  const wMat = new THREE.MeshStandardMaterial({
    color: wColor,
    emissive: weaponItem?.tier === 'starter' ? 0x000000 : wColor,
    emissiveIntensity: weaponItem?.tier === 'legend' ? 0.55 : 0.25,
    roughness: 0.25,
    metalness: 0.65,
  });
  const wGlowMat = new THREE.MeshStandardMaterial({
    color: wAccent,
    emissive: wAccent,
    emissiveIntensity: 0.9,
    roughness: 0.15,
  });

  if (weaponId === 'weapon_leaf_bow' || weaponId === 'weapon_rose_bow') {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20, Math.PI), wMat);
    arc.rotation.z = -Math.PI / 2;
    arc.position.set(0, 0.2, 0.2);
    const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 6), wGlowMat);
    arrow.rotation.x = Math.PI / 2;
    arrow.position.set(0, 0.2, 0.25);
    weaponGroup.add(arc, arrow);
  } else if (weaponId === 'weapon_magic_wand' || weaponId === 'weapon_octa_staff') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 1.15, 8), wMat);
    shaft.position.y = 0.38;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), wGlowMat);
    gem.position.y = 1.05;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 6, 18), wGlowMat);
    ring.position.y = 1.05;
    ring.rotation.x = Math.PI / 3;
    weaponGroup.add(shaft, gem, ring);
  } else if (weaponId === 'weapon_thunder_hammer') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.95, 8), wMat);
    shaft.position.y = 0.36;
    const headMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.46, 10), wMat);
    headMesh.rotation.z = Math.PI / 2;
    headMesh.position.y = 0.85;
    const shockRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 6, 18), wGlowMat);
    shockRing.position.y = 0.85;
    weaponGroup.add(shaft, headMesh, shockRing);
  } else if (weaponId === 'weapon_butterfly_fan') {
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.05, 0.04, 12, 1, false, -Math.PI * 0.4, Math.PI * 0.8), wMat);
    fan.rotation.x = Math.PI / 2;
    fan.position.y = 0.32;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 6, 14, Math.PI * 0.8), wGlowMat);
    rim.rotation.z = Math.PI * 0.1;
    rim.position.y = 0.32;
    weaponGroup.add(fan, rim);
  } else {
    // Swords & Dragon Spear (wood_sword, crystal_greatsword, dragon_spear, light_blade)
    const isLong = weaponId === 'weapon_crystal_greatsword' || weaponId === 'weapon_dragon_spear' || weaponId === 'weapon_light_blade';
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8), wGlowMat);
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 6, 12), wGlowMat);
    guard.rotation.x = Math.PI / 2;
    guard.position.y = 0.12;
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(isLong ? 0.095 : 0.07, isLong ? 1.05 : 0.72, 6),
      wMat
    );
    blade.position.y = isLong ? 0.65 : 0.48;
    weaponGroup.add(hilt, guard, blade);
  }

  // ================= 6. 3D AURAS & WINGS =================
  const auraGroup = new THREE.Group();
  auraGroup.position.y = 0.85;
  group.add(auraGroup);

  let wings: { left: THREEType.Object3D; right: THREEType.Object3D } | null = null;
  const aColor = hexNum(auraItem?.color, 0xfbbf24);
  const aAccent = hexNum(auraItem?.accent, 0xfef08a);
  const auraMat = new THREE.MeshStandardMaterial({
    color: aColor,
    emissive: aColor,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.85,
    roughness: 0.2,
  });

  if (
    auraId === 'aura_angel_wings' ||
    auraId === 'aura_butterfly_wings' ||
    auraId === 'aura_phoenix_flame'
  ) {
    const wingGeo = new THREE.ConeGeometry(0.42, 0.95, 8);
    const wingL = new THREE.Mesh(wingGeo, auraMat);
    wingL.scale.set(0.9, 1.0, 0.14);
    wingL.position.set(-0.46, 0.15, -0.32);
    wingL.rotation.z = 0.75;

    const wingR = new THREE.Mesh(wingGeo, auraMat);
    wingR.scale.set(0.9, 1.0, 0.14);
    wingR.position.set(0.46, 0.15, -0.32);
    wingR.rotation.z = -0.75;

    auraGroup.add(wingL, wingR);
    wings = { left: wingL, right: wingR };
  } else if (auraId === 'aura_star_ring' || auraId === 'aura_galaxy_halo') {
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.032, 8, 32), auraMat);
    ring1.rotation.x = Math.PI / 2.6;
    auraGroup.add(ring1);
    if (auraId === 'aura_galaxy_halo') {
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.02, 0.025, 8, 32),
        new THREE.MeshBasicMaterial({ color: aAccent })
      );
      ring2.rotation.y = Math.PI / 3;
      ring2.rotation.x = -Math.PI / 3;
      auraGroup.add(ring2);
    }
  } else if (auraId === 'aura_frost_ice') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), auraMat);
      shard.position.set(Math.cos(a) * 0.85, Math.sin(i) * 0.25, Math.sin(a) * 0.85);
      auraGroup.add(shard);
    }
  }

  // ================= 7. 60FPS ANIMATION CONTROLLER =================
  const animate = (t: number, action: HeroRigAction) => {
    // Idle breathing
    bodyRoot.position.y = Math.sin(t * 2.8) * 0.035;
    head.rotation.y = Math.sin(t * 1.4) * 0.08;
    leftArm.rotation.x = Math.sin(t * 2.6) * 0.08;
    rightArm.rotation.x = -0.25 + Math.sin(t * 2.6 + 1) * 0.06;

    if (cape) {
      cape.rotation.x = 0.18 + Math.sin(t * 3.4) * 0.06;
    }

    if (wings) {
      const flap = Math.sin(t * 4.5) * 0.22;
      wings.left.rotation.y = -0.25 + flap;
      wings.right.rotation.y = 0.25 - flap;
    }

    if (auraId === 'aura_star_ring' || auraId === 'aura_galaxy_halo' || auraId === 'aura_frost_ice') {
      auraGroup.rotation.y = t * 1.2;
    }

    // Action overrides
    if (action === 'attack') {
      rightArm.rotation.x = -1.35 + Math.sin(t * 18) * 0.45;
      bodyRoot.rotation.x = 0.14;
    } else if (action === 'ultimate') {
      bodyRoot.position.y = 0.22 + Math.sin(t * 8) * 0.06;
      rightArm.rotation.x = -2.2 + Math.sin(t * 22) * 0.4;
      leftArm.rotation.x = -1.1;
      auraGroup.rotation.y = t * 4.5;
    } else if (action === 'hurt') {
      bodyRoot.rotation.x = -0.18;
      bodyRoot.position.x = Math.sin(t * 40) * 0.06;
    } else if (action === 'victory') {
      bodyRoot.position.y = Math.abs(Math.sin(t * 6)) * 0.22;
      rightArm.rotation.x = -2.4;
      leftArm.rotation.x = -2.1;
    } else {
      bodyRoot.rotation.x = 0;
      bodyRoot.position.x = 0;
    }
  };

  return {
    group,
    head,
    rightArm,
    leftArm,
    cape,
    wings,
    auraGroup,
    weaponGroup,
    vfxColor,
    animate,
  };
}
