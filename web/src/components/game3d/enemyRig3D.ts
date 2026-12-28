import type * as THREEType from 'three';

export type EnemyRigState = 'idle' | 'hurt' | 'attack' | 'defeated';

export interface EnemyRigInstance {
  group: THREEType.Group;
  wings: { left: THREEType.Object3D; right: THREEType.Object3D } | null;
  weaponGroup: THREEType.Group;
  auraGroup: THREEType.Group;
  animate: (t: number, state: EnemyRigState) => void;
}

export function buildEnemyRig3D(
  THREE: typeof THREEType,
  stageNum: 1 | 2 | 3 | 4,
  gradeNum = 6
): EnemyRigInstance {
  const group = new THREE.Group();
  const bodyRoot = new THREE.Group();
  const weaponGroup = new THREE.Group();
  const auraGroup = new THREE.Group();
  group.add(bodyRoot);
  group.add(auraGroup);

  let wings: { left: THREEType.Object3D; right: THREEType.Object3D } | null = null;
  let tail: THREEType.Object3D | null = null;

  if (stageNum === 1) {
    // Ải 1: Vệ Binh Đá Cổ Ngữ 3D (Giáp pha lê ngọc bích, mắt vàng sáng, vòng cổ ngữ xoay, búa ngọc 3D)
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.45,
      metalness: 0.35,
      flatShading: true,
    });
    const jadeMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.4,
    });
    const goldGlow = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });

    // Legs & Heavy Torso
    const legGeo = new THREE.CapsuleGeometry(0.15, 0.28, 6, 10);
    const legL = new THREE.Mesh(legGeo, stoneMat);
    legL.position.set(-0.22, 0.28, 0);
    const legR = new THREE.Mesh(legGeo, stoneMat);
    legR.position.set(0.22, 0.28, 0);
    bodyRoot.add(legL, legR);

    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), stoneMat);
    torso.scale.set(1.05, 1.15, 0.85);
    torso.position.y = 0.95;
    bodyRoot.add(torso);

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), goldGlow);
    core.position.set(0, 0.96, 0.35);
    bodyRoot.add(core);

    // Crystal Pauldrons
    [-0.52, 0.52].forEach((px) => {
      const p = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), jadeMat);
      p.position.set(px, 1.25, 0);
      bodyRoot.add(p);
    });

    // Head + Glowing Yellow Eyes
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 0), stoneMat);
    head.position.y = 1.62;
    [-0.1, 0.1].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldGlow);
      eye.position.set(ex, 0.02, 0.25);
      head.add(eye);
    });
    bodyRoot.add(head);

    // Jade Warhammer
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.1, 8), stoneMat);
    shaft.position.y = 0.35;
    const hammerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.48, 8), jadeMat);
    hammerHead.rotation.z = Math.PI / 2;
    hammerHead.position.y = 0.92;
    weaponGroup.add(shaft, hammerHead);
    weaponGroup.position.set(0.55, 0.72, 0.25);
    bodyRoot.add(weaponGroup);

    // Rotating Rune Ring
    const runeRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.032, 6, 24), jadeMat);
    runeRing.rotation.x = Math.PI / 2;
    auraGroup.position.y = 0.18;
    auraGroup.add(runeRing);
  } else if (stageNum === 2) {
    // Ải 2: Chiến Binh Sét Tốc Độ 3D (Giáp đen-vàng bóng, song kiếm sét vàng, vòng điện xoay)
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.8,
    });
    const thunderGold = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.6,
    });

    const legGeo = new THREE.CapsuleGeometry(0.11, 0.3, 6, 10);
    const legL = new THREE.Mesh(legGeo, darkMetal);
    legL.position.set(-0.18, 0.28, 0);
    const legR = new THREE.Mesh(legGeo, darkMetal);
    legR.position.set(0.18, 0.28, 0);
    bodyRoot.add(legL, legR);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.44, 8, 14), darkMetal);
    torso.position.y = 0.88;
    bodyRoot.add(torso);

    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 18), thunderGold);
    chestRing.position.set(0, 0.94, 0.24);
    bodyRoot.add(chestRing);

    // Sleek Helm + Visor
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), darkMetal);
    helm.position.y = 1.48;
    const visor = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 6, 16, Math.PI * 0.8), thunderGold);
    visor.rotation.x = Math.PI / 2;
    visor.rotation.z = Math.PI * 0.1;
    visor.position.set(0, 0.0, 0.06);
    helm.add(visor);
    bodyRoot.add(helm);

    // Twin Lightning Blades
    [-0.45, 0.45].forEach((bx) => {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.88, 6), thunderGold);
      blade.position.set(bx, 0.85, 0.38);
      blade.rotation.x = Math.PI / 2.4;
      weaponGroup.add(blade);
    });
    bodyRoot.add(weaponGroup);

    // Electric Orbit Rings
    const eRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.026, 6, 28), thunderGold);
    eRing1.rotation.x = Math.PI / 2.5;
    const eRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.022, 6, 28), thunderGold);
    eRing2.rotation.y = Math.PI / 3;
    auraGroup.position.y = 0.9;
    auraGroup.add(eRing1, eRing2);
  } else if (stageNum === 3) {
    // Ải 3: Thủ Hộ Tháp Hắc Ám 3D (Giáp tím-bạc, áo choàng tím, sừng nhỏ, trường thương năng lượng tím)
    const purpleMat = new THREE.MeshStandardMaterial({
      color: 0x6b21a8,
      roughness: 0.35,
      metalness: 0.5,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.25,
      metalness: 0.75,
    });
    const mysticGlow = new THREE.MeshStandardMaterial({
      color: 0xe879f9,
      emissive: 0xc026d3,
      emissiveIntensity: 0.95,
      roughness: 0.15,
    });

    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.12, 12), purpleMat);
    robe.position.y = 0.56;
    bodyRoot.add(robe);

    const pauldrons = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.09, 8, 18), silverMat);
    pauldrons.rotation.x = Math.PI / 2;
    pauldrons.position.y = 1.08;
    bodyRoot.add(pauldrons);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 12), silverMat);
    head.position.y = 1.44;
    [-0.16, 0.16].forEach((hx, i) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.28, 8), mysticGlow);
      horn.position.set(hx, 0.26, 0);
      horn.rotation.z = i === 0 ? 0.35 : -0.35;
      head.add(horn);
    });
    bodyRoot.add(head);

    // Energy Spear
    const spearShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.55, 8), silverMat);
    spearShaft.position.y = 0.55;
    const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 6), mysticGlow);
    spearTip.position.y = 1.42;
    weaponGroup.add(spearShaft, spearTip);
    weaponGroup.position.set(0.48, 0.25, 0.2);
    weaponGroup.rotation.x = 0.35;
    bodyRoot.add(weaponGroup);

    const mysticRing = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.03, 8, 28), mysticGlow);
    mysticRing.rotation.x = Math.PI / 2;
    auraGroup.position.y = 0.2;
    auraGroup.add(mysticRing);
  } else {
    // Ải 4: Trùm Cuối 3D theo gradeNum (Nổi bật Rồng Lửa 3D vỗ cánh thực sự!)
    const isDragon = gradeNum === 6 || gradeNum === 9;
    const bossMain = new THREE.MeshStandardMaterial({
      color: gradeNum === 7 ? 0x0f766e : gradeNum === 8 ? 0x4c1d95 : 0x881337,
      roughness: 0.32,
      metalness: 0.65,
      flatShading: true,
    });
    const darkArmor = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.4,
      metalness: 0.75,
    });
    const fireGold = new THREE.MeshStandardMaterial({
      color: gradeNum === 7 ? 0x38bdf8 : gradeNum === 8 ? 0xe879f9 : 0xfbbf24,
      emissive: gradeNum === 7 ? 0x0284c7 : gradeNum === 8 ? 0xc026d3 : 0xe11d48,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });

    // Heavy Dragon/Boss Body
    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.56, 0), bossMain);
    torso.scale.set(1.05, 1.25, 0.95);
    torso.position.y = 1.02;
    bodyRoot.add(torso);

    const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), fireGold);
    coreGem.position.set(0, 1.05, 0.48);
    bodyRoot.add(coreGem);

    // Legs
    const legGeo = new THREE.CapsuleGeometry(0.16, 0.3, 6, 10);
    const lLeg = new THREE.Mesh(legGeo, darkArmor);
    lLeg.position.set(-0.26, 0.28, 0);
    const rLeg = new THREE.Mesh(legGeo, darkArmor);
    rLeg.position.set(0.26, 0.28, 0);
    bodyRoot.add(lLeg, rLeg);

    // Boss Head + Twin Golden Fire Horns
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), darkArmor);
    head.position.set(0, 1.82, 0.1);
    [-0.22, 0.22].forEach((hx, idx) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.55, 8), fireGold);
      horn.position.set(hx, 0.36, -0.05);
      horn.rotation.z = idx === 0 ? 0.38 : -0.38;
      head.add(horn);
    });
    [-0.12, 0.12].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), fireGold);
      eye.position.set(ex, 0.04, 0.3);
      head.add(eye);
    });
    bodyRoot.add(head);

    // Large 3D Dragon/Boss Wings (Flapping in animate)
    const wingGeo = new THREE.ConeGeometry(0.58, 1.35, 6);
    const wingL = new THREE.Mesh(wingGeo, bossMain);
    wingL.scale.set(1.0, 1.0, 0.12);
    wingL.position.set(-0.72, 1.35, -0.28);
    wingL.rotation.z = 0.85;

    const wingR = new THREE.Mesh(wingGeo, bossMain);
    wingR.scale.set(1.0, 1.0, 0.12);
    wingR.position.set(0.72, 1.35, -0.28);
    wingR.rotation.z = -0.85;

    bodyRoot.add(wingL, wingR);
    wings = { left: wingL, right: wingR };

    // Dragon Tail
    if (isDragon) {
      const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.1, 8), bossMain);
      tailMesh.rotation.x = -Math.PI / 2.6;
      tailMesh.position.set(0, 0.52, -0.62);
      bodyRoot.add(tailMesh);
      tail = tailMesh;
    }

    // Orbiting Fire Crown Aura
    const bossAura = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.045, 8, 32), fireGold);
    bossAura.rotation.x = Math.PI / 2;
    auraGroup.position.y = 0.12;
    auraGroup.add(bossAura);
  }

  const animate = (t: number, state: EnemyRigState) => {
    bodyRoot.position.y = Math.sin(t * 2.4 + 0.8) * 0.05;
    auraGroup.rotation.y = -t * 1.1;

    if (wings) {
      const flap = Math.sin(t * 4.2) * 0.28;
      wings.left.rotation.y = -0.3 + flap;
      wings.right.rotation.y = 0.3 - flap;
    }
    if (tail) {
      tail.rotation.z = Math.sin(t * 3.5) * 0.18;
    }

    if (state === 'hurt') {
      bodyRoot.position.x = 0.22 + Math.sin(t * 45) * 0.09;
      bodyRoot.rotation.z = -0.15;
    } else if (state === 'attack') {
      bodyRoot.position.x = -0.38;
      bodyRoot.rotation.z = 0.18;
    } else if (state === 'defeated') {
      bodyRoot.scale.lerp(new THREE.Vector3(0.08, 0.08, 0.08), 0.1);
      bodyRoot.rotation.y += 0.15;
    } else {
      bodyRoot.position.x = 0;
      bodyRoot.rotation.z = 0;
    }
  };

  return { group, wings, weaponGroup, auraGroup, animate };
}
