import type * as THREEType from 'three';

export type HeroClass3D = 'knight' | 'mage' | 'ranger';

export interface HeroRig3D {
  group: THREEType.Group;
  weaponGroup: THREEType.Group;
  auraRings: THREEType.Object3D[];
  crystalParts: THREEType.Object3D[];
}

export interface BossRig3D {
  group: THREEType.Group;
  crownGroup: THREEType.Group;
  auraRing: THREEType.Object3D;
}

export function createHeroMesh3D(
  THREE: typeof THREEType,
  heroClass: HeroClass3D = 'knight'
): HeroRig3D {
  const group = new THREE.Group();
  const weaponGroup = new THREE.Group();
  const auraRings: THREEType.Object3D[] = [];
  const crystalParts: THREEType.Object3D[] = [];

  if (heroClass === 'knight') {
    // ⚔️ Hiệp Sĩ Đại Số: Giáp bạc-xanh lam, mũ trụ có mào, Đại Kiếm + Khiên Lục Giác
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.35,
      metalness: 0.65,
      flatShading: true,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.25,
      metalness: 0.8,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xb45309,
      emissiveIntensity: 0.35,
      metalness: 0.75,
      roughness: 0.25,
    });

    // Torso & Pauldrons
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 0.44), armorMat);
    torso.position.y = 0.72;
    group.add(torso);

    const pauldronGeo = new THREE.DodecahedronGeometry(0.24, 0);
    const leftP = new THREE.Mesh(pauldronGeo, silverMat);
    leftP.position.set(-0.46, 1.04, 0);
    const rightP = new THREE.Mesh(pauldronGeo, silverMat);
    rightP.position.set(0.46, 1.04, 0);
    group.add(leftP, rightP);

    // Helmet + Plume + Visor
    const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.42, 8), silverMat);
    helm.position.y = 1.38;
    group.add(helm);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.14), glowMat);
    visor.position.set(0, 1.38, 0.22);
    group.add(visor);

    const plume = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.38), goldMat);
    plume.position.set(0, 1.66, -0.02);
    group.add(plume);

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.11, 0.1, 0.38, 6);
    const legL = new THREE.Mesh(legGeo, armorMat);
    legL.position.set(-0.18, 0.19, 0);
    const legR = new THREE.Mesh(legGeo, armorMat);
    legR.position.set(0.18, 0.19, 0);
    group.add(legL, legR);

    // Right Hand: Đại Kiếm Năng Lượng
    const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), goldMat);
    hilt.position.set(0, 0.15, 0);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.12, 0.05), glowMat);
    blade.position.set(0, 0.74, 0);
    weaponGroup.add(hilt, blade);
    weaponGroup.position.set(0.56, 0.76, 0.22);
    weaponGroup.rotation.z = -0.35;
    weaponGroup.rotation.x = 0.25;
    group.add(weaponGroup);

    // Left Hand: Khiên Lục Giác phát sáng
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.07, 6), armorMat);
    shield.rotation.x = Math.PI / 2;
    const shieldTrim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.035, 6, 6), glowMat);
    shield.add(shieldTrim);
    shield.position.set(-0.56, 0.8, 0.24);
    shield.rotation.y = 0.35;
    group.add(shield);
  } else if (heroClass === 'mage') {
    // 🧙 Pháp Sư Hình Học: Áo choàng tím-hồng ngọc, mũ chóp nhọn vành vàng, Trượng Pha Lê + 2 vòng ma trận
    const robeMat = new THREE.MeshStandardMaterial({
      color: 0x7e22ce,
      roughness: 0.5,
      metalness: 0.25,
      flatShading: true,
    });
    const trimGoldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
      metalness: 0.7,
      roughness: 0.3,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xe879f9,
      emissive: 0xc026d3,
      emissiveIntensity: 0.95,
      roughness: 0.15,
      metalness: 0.3,
      flatShading: true,
    });

    // Robe Cone
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.16, 8), robeMat);
    robe.position.y = 0.58;
    group.add(robe);

    // Head + Glowing Eyes
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.6 }));
    head.position.y = 1.24;
    group.add(head);

    // Pointed Wizard Hat + Gold Brim
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 12), trimGoldMat);
    brim.position.y = 1.4;
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.58, 8), robeMat);
    hatCone.position.y = 1.69;
    hatCone.rotation.z = -0.1;
    group.add(brim, hatCone);

    // Staff + Rotating Octahedron Crystal
    const staffShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.45, 6), trimGoldMat);
    staffShaft.position.y = 0.72;
    const staffCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), crystalMat);
    staffCrystal.position.y = 1.56;
    weaponGroup.add(staffShaft, staffCrystal);
    weaponGroup.position.set(0.52, 0.05, 0.22);
    group.add(weaponGroup);
    crystalParts.push(staffCrystal);

    // 2 Geometric Matrix Rings orbiting the Mage
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.028, 6, 28), crystalMat);
    ring1.position.y = 0.78;
    ring1.rotation.x = Math.PI / 2.5;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.024, 6, 28), trimGoldMat);
    ring2.position.y = 0.78;
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 3;
    group.add(ring1, ring2);
    auraRings.push(ring1, ring2);
  } else {
    // 🏹 Thần Tốc Toán Học: Áo choàng Ngọc Lục Bảo-Hoàng Kim, mũ trùm gọn, Cung Tia Chớp + vệt gió vàng
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.45,
      metalness: 0.25,
      flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
      metalness: 0.65,
      roughness: 0.25,
    });
    const hoodMat = new THREE.MeshStandardMaterial({
      color: 0x064e3b,
      roughness: 0.55,
      flatShading: true,
    });

    // Sleek Body + Gold Chest Strap
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.84, 7), emeraldMat);
    body.position.y = 0.68;
    group.add(body);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.38), goldMat);
    strap.position.y = 0.82;
    strap.rotation.z = 0.35;
    group.add(strap);

    // Hooded Head
    const hood = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25, 0), hoodMat);
    hood.position.y = 1.28;
    group.add(hood);

    // Golden Wind Scarf Trail behind
    const scarf = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 5), goldMat);
    scarf.position.set(-0.22, 1.02, -0.35);
    scarf.rotation.x = -Math.PI / 2.6;
    scarf.rotation.z = 0.25;
    group.add(scarf);
    crystalParts.push(scarf);

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.36, 6);
    const legL = new THREE.Mesh(legGeo, hoodMat);
    legL.position.set(-0.15, 0.18, 0);
    const legR = new THREE.Mesh(legGeo, hoodMat);
    legR.position.set(0.15, 0.18, 0);
    group.add(legL, legR);

    // Lightning Energy Bow
    const bowArc = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 8, 18, Math.PI), goldMat);
    bowArc.rotation.z = -Math.PI / 2;
    const bowString = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.9, 4),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75, 5), goldMat);
    arrow.rotation.z = -Math.PI / 2;
    arrow.position.x = 0.18;
    weaponGroup.add(bowArc, bowString, arrow);
    weaponGroup.position.set(0.46, 0.88, 0.24);
    group.add(weaponGroup);
  }

  return { group, weaponGroup, auraRings, crystalParts };
}

export function createBossMesh3D(THREE: typeof THREEType): BossRig3D {
  const group = new THREE.Group();
  const crownGroup = new THREE.Group();

  const darkArmor = new THREE.MeshStandardMaterial({
    color: 0x1e1b2e,
    roughness: 0.4,
    metalness: 0.7,
    flatShading: true,
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xbe123c,
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.35,
    flatShading: true,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.55,
    metalness: 0.75,
    roughness: 0.25,
  });

  // Heavy Boss Torso
  const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.74, 0), darkArmor);
  torso.position.y = 1.05;
  group.add(torso);

  // Core Ruby Heart
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), rubyMat);
  core.position.set(0, 1.05, 0.58);
  group.add(core);

  // Spiked Shoulder Armor
  const spikeGeo = new THREE.ConeGeometry(0.26, 0.7, 5);
  const leftSpike = new THREE.Mesh(spikeGeo, rubyMat);
  leftSpike.position.set(-0.82, 1.5, 0);
  leftSpike.rotation.z = 0.45;
  const rightSpike = new THREE.Mesh(spikeGeo, rubyMat);
  rightSpike.position.set(0.82, 1.5, 0);
  rightSpike.rotation.z = -0.45;
  group.add(leftSpike, rightSpike);

  // Boss Head + Horns
  const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), darkArmor);
  head.position.y = 1.92;
  group.add(head);

  const hornGeo = new THREE.ConeGeometry(0.1, 0.52, 5);
  const hornL = new THREE.Mesh(hornGeo, goldMat);
  hornL.position.set(-0.28, 2.26, 0);
  hornL.rotation.z = 0.35;
  const hornR = new THREE.Mesh(hornGeo, goldMat);
  hornR.position.set(0.28, 2.26, 0);
  hornR.rotation.z = -0.35;
  group.add(hornL, hornR);

  // Rotating Fire Crown
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 8, 24), rubyMat);
  crownRing.rotation.x = Math.PI / 2;
  const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), goldMat);
  crownGem.position.y = 0.2;
  crownGroup.add(crownRing, crownGem);
  crownGroup.position.y = 2.48;
  group.add(crownGroup);

  // Base Energy Aura
  const auraRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.16, 28), rubyMat);
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = 0.06;
  group.add(auraRing);

  return { group, crownGroup, auraRing };
}

export function createHeroProjectile3D(
  THREE: typeof THREEType,
  heroClass: HeroClass3D = 'knight'
): THREEType.Group {
  const group = new THREE.Group();

  if (heroClass === 'knight') {
    // Kiếm khí lưỡi liềm xanh lam
    const slashMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.2,
      roughness: 0.15,
    });
    const slash = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 8, 18, Math.PI * 0.9), slashMat);
    slash.rotation.z = -Math.PI * 0.45;
    group.add(slash);
  } else if (heroClass === 'mage') {
    // Chùm phép đa giác tím-hồng
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0xe879f9,
      emissive: 0xc026d3,
      emissiveIntensity: 1.25,
      flatShading: true,
    });
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), orbMat);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.035, 6, 18),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    ring.rotation.x = Math.PI / 2.5;
    group.add(orb, ring);
  } else {
    // Mũi tên tia chớp hoàng kim
    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 1.2,
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 6), arrowMat);
    shaft.rotation.z = -Math.PI / 2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 6), arrowMat);
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.42;
    group.add(shaft, tip);
  }

  return group;
}
