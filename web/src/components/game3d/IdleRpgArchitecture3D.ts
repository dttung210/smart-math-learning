import * as THREE from 'three';

export interface ZoneArchitecture3D {
  group: THREE.Group;
  update: (t: number, progress: number, combo: number, isRunning: boolean) => void;
  dispose: () => void;
}

export function buildZoneArchitecture3D(stageNum: 1 | 2 | 3 | 4): ZoneArchitecture3D {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  let onUpdate: (t: number, progress: number, combo: number, isRunning: boolean) => void = () => {};

  if (stageNum === 1) {
    // KHU VỰC 1: Cầu Đá Pha Lê & Cổng Thành Cổ
    const bridgeSlabs: THREE.Mesh[] = [];
    const lanterns: THREE.Mesh[] = [];

    const stoneMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.2 })
    );
    const railMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.25 })
    );
    const crystalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );

    const slabGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.16, 2.2));
    for (let i = 0; i < 10; i++) {
      const sMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x0f3d4c,
          emissive: 0x0284c7,
          emissiveIntensity: 0.22,
          roughness: 0.25,
          metalness: 0.45,
        })
      );
      const slab = new THREE.Mesh(slabGeo, sMat);
      slab.position.set(-3.3 + i * 0.74, -0.08, 0.25);
      group.add(slab);
      bridgeSlabs.push(slab);
    }

    // Lan can đá 2 bên cầu
    const railGeo = trackGeo(new THREE.BoxGeometry(7.6, 0.14, 0.12));
    const railBack = new THREE.Mesh(railGeo, railMat);
    railBack.position.set(0, 0.35, -0.82);
    const railFront = new THREE.Mesh(railGeo, railMat);
    railFront.position.set(0, 0.35, 1.32);
    group.add(railBack, railFront);

    // 6 trụ đèn lồng pha lê tỏa sáng
    const postGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.11, 0.95, 8));
    const orbGeo = trackGeo(new THREE.OctahedronGeometry(0.16, 0));
    [-2.7, 0, 2.7].forEach((px) => {
      [-0.82, 1.32].forEach((pz) => {
        const post = new THREE.Mesh(postGeo, stoneMat);
        post.position.set(px, 0.45, pz);
        const orb = new THREE.Mesh(orbGeo, crystalMat);
        orb.position.set(px, 1.06, pz);
        group.add(post, orb);
        lanterns.push(orb);
      });
    });

    // Cổng Thành Đá 3D có 2 tháp canh răng cưa & vòm cổng phát sáng phía cuối cầu
    const gateGroup = new THREE.Group();
    gateGroup.position.set(3.55, 0, -1.15);
    gateGroup.rotation.y = -0.38;
    const towerGeo = trackGeo(new THREE.CylinderGeometry(0.45, 0.55, 2.8, 8));
    const merlonGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.22, 0.18));
    [-1.15, 1.15].forEach((tx) => {
      const tower = new THREE.Mesh(towerGeo, stoneMat);
      tower.position.set(tx, 1.4, 0);
      gateGroup.add(tower);
      for (let m = 0; m < 4; m++) {
        const ang = (m / 4) * Math.PI * 2;
        const merlon = new THREE.Mesh(merlonGeo, railMat);
        merlon.position.set(tx + Math.cos(ang) * 0.36, 2.9, Math.sin(ang) * 0.36);
        gateGroup.add(merlon);
      }
    });
    const lintel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.45, 0.5)), stoneMat);
    lintel.position.set(0, 2.4, 0);
    const portalArch = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.85, 0.08, 8, 24, Math.PI)),
      crystalMat
    );
    portalArch.position.set(0, 1.35, 0.18);
    gateGroup.add(lintel, portalArch);
    group.add(gateGroup);

    onUpdate = (t, progress) => {
      const litCount = Math.round(progress * bridgeSlabs.length);
      bridgeSlabs.forEach((slab, idx) => {
        const m = slab.material as THREE.MeshStandardMaterial;
        if (idx < litCount) {
          m.color.setHex(0x10b981);
          m.emissive.setHex(0x34d399);
          m.emissiveIntensity = 0.85;
          slab.position.y = -0.04 + Math.sin(t * 2.5 + idx * 0.4) * 0.025;
        } else {
          m.color.setHex(0x0f3d4c);
          m.emissive.setHex(0x0284c7);
          m.emissiveIntensity = 0.22;
          slab.position.y = -0.08;
        }
      });
      lanterns.forEach((orb, idx) => {
        orb.rotation.y = t * 1.6 + idx;
        orb.position.y = 1.06 + Math.sin(t * 2.4 + idx) * 0.05;
      });
    };
  } else if (stageNum === 2) {
    // KHU VỰC 2: Đại Lộ Đền Thờ Cột Đá & Cổng Sấm Sét
    const marbleMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.45, metalness: 0.35 })
    );
    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.75,
      })
    );
    const flameMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 })
    );

    const floor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.2, 0.16, 3.6)), marbleMat);
    floor.position.set(0, -0.08, -0.2);
    const trimF = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.2, 0.05, 0.1)), goldMat);
    trimF.position.set(0, 0.01, 1.55);
    const trimB = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.2, 0.05, 0.1)), goldMat);
    trimB.position.set(0, 0.01, -1.95);
    group.add(floor, trimF, trimB);

    // 2 hàng 6 cột đá cổ đại có chân đế & đầu cột + vòm hành lang + chậu đuốc lửa
    const baseGeo = trackGeo(new THREE.BoxGeometry(0.55, 0.22, 0.55));
    const colGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 2.2, 12));
    const capGeo = trackGeo(new THREE.BoxGeometry(0.58, 0.2, 0.58));
    const beamGeo = trackGeo(new THREE.BoxGeometry(0.45, 0.22, 1.8));
    const torchFlames: THREE.Mesh[] = [];

    [-2.8, 0, 2.8].forEach((cx) => {
      [-1.55, -3.15].forEach((cz) => {
        const b = new THREE.Mesh(baseGeo, marbleMat);
        b.position.set(cx, 0.11, cz);
        const col = new THREE.Mesh(colGeo, marbleMat);
        col.position.set(cx, 1.25, cz);
        const cap = new THREE.Mesh(capGeo, goldMat);
        cap.position.set(cx, 2.4, cz);
        group.add(b, col, cap);
      });
      const beam = new THREE.Mesh(beamGeo, marbleMat);
      beam.position.set(cx, 2.6, -2.35);
      group.add(beam);

      // Chậu đuốc lửa rực cháy trước hàng cột
      const brazier = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.22, 0.12, 0.28, 10)),
        goldMat
      );
      brazier.position.set(cx, 0.14, -1.05);
      const flame = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.15, 0.42, 8)), flameMat);
      flame.position.set(cx, 0.45, -1.05);
      group.add(brazier, flame);
      torchFlames.push(flame);
    });

    // 3 cổng sấm sét năng lượng trôi tốc độ khi chạy/combo
    const thunderGates: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const gate = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(2.35, 0.06, 8, 32)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0xfacc15 : 0xa855f7,
            transparent: true,
            opacity: 0.78,
          })
        )
      );
      gate.position.set(0, 1.2, -i * 5.5 - 1.5);
      group.add(gate);
      thunderGates.push(gate);
    }

    onUpdate = (t, _progress, combo, isRunning) => {
      const speed = (isRunning ? 9.5 : 4.2) + Math.min(combo, 8) * 1.4;
      thunderGates.forEach((gate, idx) => {
        gate.position.z += 0.016 * speed;
        gate.rotation.z = t * (idx % 2 === 0 ? 0.9 : -0.9);
        if (gate.position.z > 3.5) gate.position.z -= 16.5;
      });
      torchFlames.forEach((fl, idx) => {
        fl.scale.y = 0.85 + Math.sin(t * 10 + idx) * 0.25;
      });
    };
  } else if (stageNum === 3) {
    // KHU VỰC 3: Tháp Cổ Xoắn Ốc 10 Tầng & Đài Thiên Văn
    const towerMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.35 })
    );
    const runeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.75,
        roughness: 0.25,
      })
    );
    const bronzeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xb45309,
        emissiveIntensity: 0.4,
        roughness: 0.22,
        metalness: 0.85,
      })
    );

    // Bệ tháp bát giác + tường răng cưa
    const dais = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.6, 3.9, 0.24, 8)), towerMat);
    dais.position.set(0, -0.12, -0.2);
    group.add(dais);

    const merlonGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.32, 0.24));
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      if (Math.sin(ang) > 0.4) continue; // Mở mặt trước cho camera rõ
      const m = new THREE.Mesh(merlonGeo, towerMat);
      m.position.set(Math.cos(ang) * 3.55, 0.14, -0.2 + Math.sin(ang) * 3.55);
      m.rotation.y = -ang;
      group.add(m);
    }

    // 4 cột đá cổ ngữ phát sáng
    const runePillarGeo = trackGeo(new THREE.BoxGeometry(0.28, 2.3, 0.28));
    [
      [-2.8, -1.6],
      [-1.1, -2.5],
      [1.1, -2.5],
      [2.8, -1.6],
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(runePillarGeo, towerMat);
      p.position.set(px, 1.15, pz);
      const strip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.8, 0.3)), runeMat);
      strip.position.set(px, 1.15, pz);
      group.add(p, strip);
    });

    // 10 bậc thang đá xoắn ốc nổi lơ lửng nâng dần tầng 1->10
    const spiralSteps: THREE.Mesh[] = [];
    const stepGeo = trackGeo(new THREE.BoxGeometry(0.75, 0.12, 0.42));
    for (let i = 0; i < 10; i++) {
      const sMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x334155,
          emissive: 0x6366f1,
          emissiveIntensity: 0.2,
          roughness: 0.3,
        })
      );
      const step = new THREE.Mesh(stepGeo, sMat);
      const ang = -Math.PI * 0.85 + (i / 9) * Math.PI * 1.15;
      step.position.set(Math.cos(ang) * 2.5, 0.22 + i * 0.24, -1.6 + Math.sin(ang) * 1.1);
      step.rotation.y = -ang;
      group.add(step);
      spiralSteps.push(step);
    }

    // Vòng Thiên Văn 3D bằng đồng vàng xoay trên đỉnh
    const astrolabe = new THREE.Group();
    astrolabe.position.set(0, 2.45, -1.9);
    const ring1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95, 0.045, 8, 36)), bronzeMat);
    const ring2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.74, 0.038, 8, 32)), bronzeMat);
    const coreStar = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.2, 0)), runeMat);
    astrolabe.add(ring1, ring2, coreStar);
    group.add(astrolabe);

    onUpdate = (t, progress) => {
      const activeTier = Math.round(progress * 9);
      spiralSteps.forEach((step, idx) => {
        const m = step.material as THREE.MeshStandardMaterial;
        if (idx <= activeTier) {
          m.color.setHex(0xc084fc);
          m.emissive.setHex(0xfbbf24);
          m.emissiveIntensity = 0.75;
        } else {
          m.color.setHex(0x334155);
          m.emissive.setHex(0x6366f1);
          m.emissiveIntensity = 0.2;
        }
      });
      ring1.rotation.y = t * 0.8;
      ring1.rotation.x = Math.PI / 4 + Math.sin(t * 0.5) * 0.2;
      ring2.rotation.x = t * -1.1;
      ring2.rotation.z = t * 0.6;
      coreStar.rotation.y = t * 1.8;
    };
  } else {
    // KHU VỰC 4: Pháo Đài Ngai Vàng Hắc Long & Đấu Trường Nham Thạch
    const obsidianMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.65, metalness: 0.4 })
    );
    const lavaMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xea580c,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      })
    );

    // Đấu trường đá núi lửa 2 bậc + khe dung nham rực đỏ
    const lowerArena = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(4.1, 4.4, 0.22, 24)),
      obsidianMat
    );
    lowerArena.position.set(0, -0.14, 0.0);
    const upperArena = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(3.35, 3.55, 0.14, 24)),
      obsidianMat
    );
    upperArena.position.set(0, -0.05, 0.0);
    const lavaRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.45, 0.065, 8, 42)), lavaMat);
    lavaRing.rotation.x = Math.PI / 2;
    lavaRing.position.set(0, 0.02, 0.0);
    group.add(lowerArena, upperArena, lavaRing);

    // Ngai Vàng Hắc Long 3D khổng lồ có cặp sừng đá sau lưng Boss
    const throneGroup = new THREE.Group();
    throneGroup.position.set(2.95, 0, -0.95);
    throneGroup.rotation.y = -0.55;
    const seat = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.15, 0.55, 0.9)), obsidianMat);
    seat.position.y = 0.28;
    const backrest = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.05, 1.85, 0.22)), obsidianMat);
    backrest.position.set(0, 1.15, -0.35);
    [-0.52, 0.52].forEach((hx, idx) => {
      const horn = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.16, 1.15, 8)), obsidianMat);
      horn.position.set(hx, 2.25, -0.35);
      horn.rotation.z = idx === 0 ? 0.35 : -0.35;
      const tip = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.08, 0.35, 8)), lavaMat);
      tip.position.set(hx * 1.32, 2.7, -0.35);
      tip.rotation.z = idx === 0 ? 0.35 : -0.35;
      throneGroup.add(horn, tip);
    });
    const dragonCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.24, 0)), lavaMat);
    dragonCore.position.set(0, 1.65, -0.2);
    throneGroup.add(seat, backrest, dragonCore);
    group.add(throneGroup);

    // Tường thành vỡ cổ đại bao quanh phía sau
    const ruinGeo = trackGeo(new THREE.BoxGeometry(0.65, 1.5, 0.35));
    [-3.1, -1.6, 0, 1.5].forEach((rx, idx) => {
      const ruin = new THREE.Mesh(ruinGeo, obsidianMat);
      ruin.scale.y = 0.7 + (idx % 3) * 0.28;
      ruin.position.set(rx, ruin.scale.y * 0.75, -2.35);
      ruin.rotation.z = (idx % 2 === 0 ? 1 : -1) * 0.06;
      group.add(ruin);
    });

    // 4 tháp chậu nham thạch phun 36 tàn lửa 3D
    const towerCoords: [number, number][] = [
      [-3.3, -1.2],
      [-1.3, -2.0],
      [1.3, -2.0],
      [3.3, -1.2],
    ];
    towerCoords.forEach(([tx, tz]) => {
      const col = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.32, 1.25, 8)), obsidianMat);
      col.position.set(tx, 0.62, tz);
      const bowl = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 10, 8)), lavaMat);
      bowl.position.set(tx, 1.32, tz);
      group.add(col, bowl);
    });

    const emberGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
    const emberMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
    const embers: { mesh: THREE.Mesh; origin: [number, number]; vx: number; vy: number }[] = [];
    for (let i = 0; i < 36; i++) {
      const origin = towerCoords[i % towerCoords.length];
      const em = new THREE.Mesh(emberGeo, emberMat);
      em.position.set(origin[0], 1.35 + Math.random() * 2.0, origin[1]);
      group.add(em);
      embers.push({
        mesh: em,
        origin,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.8 + Math.random() * 1.4,
      });
    }

    onUpdate = (t) => {
      lavaRing.rotation.z = t * 1.2;
      dragonCore.rotation.y = t * 1.8;
      embers.forEach((em) => {
        em.mesh.position.y += 0.016 * em.vy;
        em.mesh.position.x += 0.016 * em.vx;
        em.mesh.rotation.x += 0.05;
        if (em.mesh.position.y > 3.6) {
          em.mesh.position.set(em.origin[0] + (Math.random() - 0.5) * 0.25, 1.32, em.origin[1]);
        }
      });
    };
  }

  return {
    group,
    update: (t, progress, combo, isRunning) => onUpdate(t, progress, combo, isRunning),
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
