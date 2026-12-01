import * as THREE from "three";
import {
  clamp01,
  createLabelSprite,
  createReactionAura,
  type LabSceneInstance,
  makePbrMaterial,
  positionCylinderBetween,
  setLabLabelsVisible,
  tagInspectable,
} from "@/components/lab3d/sceneBuildersA";

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();

/* ============================================================================
 * LAB 6: Hemoglobin Tetramer (4HHB) — Cartoon / Ball-Stick / Surface + O2 Binding
 * ============================================================================ */
export function buildMacromolecule3DScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0xf43f5e, 4.2, 46);
  root.add(aura);

  const tetramerGroup = new THREE.Group();
  root.add(tetramerGroup);

  const subunitSpecs = [
    {
      name: "α₁-globin zanjiri (A)",
      short: "α₁-Globin",
      hex: "#38BDF8",
      color: 0x38bdf8,
      offset: new THREE.Vector3(-1.38, 1.08, 0.72),
    },
    {
      name: "α₂-globin zanjiri (C)",
      short: "α₂-Globin",
      hex: "#0EA5E9",
      color: 0x0ea5e9,
      offset: new THREE.Vector3(1.38, -1.08, -0.72),
    },
    {
      name: "β₁-globin zanjiri (B)",
      short: "β₁-Globin",
      hex: "#10B981",
      color: 0x10b981,
      offset: new THREE.Vector3(1.38, 1.08, -0.72),
    },
    {
      name: "β₂-globin zanjiri (D)",
      short: "β₂-Globin",
      hex: "#14B8A6",
      color: 0x14b8a6,
      offset: new THREE.Vector3(-1.38, -1.08, 0.72),
    },
  ];

  interface SubunitRef {
    group: THREE.Group;
    baseOffset: THREE.Vector3;
    cartoon: THREE.Mesh;
    ballStick: THREE.Group;
    surface: THREE.Mesh;
    hemeGroup: THREE.Group;
    porphyrinMat: THREE.MeshStandardMaterial;
    o2Group: THREE.Group;
    feMat: THREE.MeshStandardMaterial;
  }

  const subunits: SubunitRef[] = [];
  const atomGeo = new THREE.SphereGeometry(0.145, 12, 12);
  const o2AtomGeo = new THREE.SphereGeometry(0.17, 14, 14);

  subunitSpecs.forEach((spec, sIdx) => {
    const subGroup = new THREE.Group();
    subGroup.position.copy(spec.offset);

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const a = t * Math.PI * 5.2 + sIdx * 0.7;
      pts.push(
        new THREE.Vector3(
          Math.cos(a) * (0.72 + Math.sin(t * Math.PI) * 0.36),
          (t - 0.5) * 1.92,
          Math.sin(a) * (0.72 + Math.cos(t * Math.PI * 2) * 0.25),
        ),
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const cartoon = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 72, 0.135, 12, false),
      makePbrMaterial(spec.color, 0.28, 0.25, spec.color, 0.2),
    );
    subGroup.add(cartoon);

    const ballStick = new THREE.Group();
    const bsMat = makePbrMaterial(spec.color, 0.24, 0.35, spec.color, 0.25);
    for (let i = 0; i < pts.length; i += 2) {
      const bead = new THREE.Mesh(atomGeo, bsMat);
      bead.position.copy(pts[i]);
      ballStick.add(bead);
    }
    const wireRibbon = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 48, 0.045, 8, false),
      makePbrMaterial(0xe2e8f0, 0.3, 0.6),
    );
    ballStick.add(wireRibbon);
    ballStick.visible = false;
    subGroup.add(ballStick);

    const surface = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.2, 2),
      new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: 0.4,
        metalness: 0.12,
        transparent: true,
        opacity: 0.45,
      }),
    );
    surface.visible = false;
    subGroup.add(surface);

    // Prosthetic Heme Group (Porphyrin IX disc + central Fe2+ ion)
    const hemeGroup = new THREE.Group();
    const porphyrinMat = makePbrMaterial(0xf59e0b, 0.24, 0.55, 0xd97706, 0.4);
    const porphyrin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 0.085, 8),
      porphyrinMat,
    );
    const feMat = makePbrMaterial(0xef4444, 0.16, 0.72, 0xef4444, 0.7);
    const feIon = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 16), feMat);
    hemeGroup.add(porphyrin, feIon);
    hemeGroup.rotation.z = Math.PI / 5;
    tagInspectable(hemeGroup, {
      title: `Gem (Protoporfirin IX + Fe²⁺) — ${spec.name}`,
      category: "Prostetik Guruh",
      detail:
        "Ikki valentli temir (Fe²⁺) ioni kislorod (O₂) molekulasini qaytariluvchan koordinatsion bog‘ bilan biriktiradi.",
    });
    subGroup.add(hemeGroup);

    // Reversible O2 diatomic molecule
    const o2Group = new THREE.Group();
    const oMat = makePbrMaterial(0xf43f5e, 0.18, 0.3, 0xe11d48, 0.85);
    const o1 = new THREE.Mesh(o2AtomGeo, oMat);
    const o2 = new THREE.Mesh(o2AtomGeo, oMat);
    o1.position.x = -0.15;
    o2.position.x = 0.15;
    o2Group.add(o1, o2);
    tagInspectable(o2Group, {
      title: "Kislorod Molekulasi (O₂)",
      category: "Allosterik Ligand",
      detail:
        "pO₂ bosimi oshganda va pH 7.4 bo‘lganda Fe²⁺ markaziga kooperativ bog‘lanib gemoglobinni T-holatdan R-holatga o‘tkazadi.",
    });
    subGroup.add(o2Group);

    const subLabel = createLabelSprite(spec.short, spec.hex, 0.76);
    subLabel.position.set(0, 1.38, 0);
    subGroup.add(subLabel);

    tagInspectable(subGroup, {
      title: spec.name,
      category: "PDB 4HHB Subbirligi",
      detail:
        "Gemoglobin tetramerining 4 ta globin zanjiridan biri — 8 ta α-spiral va gidrofob gem cho‘ntagiga ega.",
    });

    tetramerGroup.add(subGroup);
    subunits.push({
      group: subGroup,
      baseOffset: spec.offset.clone(),
      cartoon,
      ballStick,
      surface,
      hemeGroup,
      porphyrinMat,
      o2Group,
      feMat,
    });
  });

  const hemeLabel = createLabelSprite("Gem (Fe²⁺) + O₂", "#F59E0B", 0.82);
  hemeLabel.position.set(0, -2.5, 0);
  root.add(hemeLabel);

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 2.5, 9.6],
    cameraTarget: [0, 0, 0],
    update: (elapsed, dt, state) => {
      const step = state.stepNumber || 1;
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4.5, dt);
      const sliderExplode = (state.params.explodeFactor ?? 0) / 100;
      const targetExplode = Math.max(sliderExplode, state.exploded ? 0.75 : 0);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, targetExplode, 5, dt);

      const pO2 = state.params.pO2 ?? 85;
      const ph = state.params.bloodPh ?? 7.4;
      const p50 = 26.8 + (7.4 - ph) * 28;
      const sat = Math.pow(pO2, 2.8) / (Math.pow(pO2, 2.8) + Math.pow(p50, 2.8));

      // Exact 10-step O2 binding choreography:
      // s1-s4: 0 O2; s5: 1 O2; s6: 2 O2; s7: T->R cooperative shift (2 O2); s8: 4 O2 (high pO2); s9-s10: live Bohr pO2/pH
      const boundCount =
        step <= 4
          ? 0
          : step === 5
            ? 1
            : step <= 7
              ? 2
              : step === 8
                ? Math.max(3, Math.min(4, Math.round(sat * 4)))
                : Math.min(4, Math.round(sat * 4));

      aura.rotation.y = elapsed * (step >= 10 ? 0.25 : 0.14);
      (aura.material as THREE.PointsMaterial).opacity =
        step >= 10 ? 0.6 : boundCount >= 3 ? 0.42 : 0.12;

      tetramerGroup.rotation.y = elapsed * 0.22;

      const isRState = step >= 7 && boundCount >= 2;

      subunits.forEach((s, idx) => {
        // s1: only alpha1 & alpha2 (idx 0,1) visible; s2+: beta1 & beta2 join tetramer
        const subVisible = idx < 2 || step >= 2;
        s.group.visible = subVisible;
        const targetSubScale = subVisible ? 1.0 : 0.01;
        s.group.scale.setScalar(THREE.MathUtils.damp(s.group.scale.x, targetSubScale, 6, dt));

        const isBound = idx < boundCount;
        const rShift = isRState ? 0.88 : 1.06; // Cooperative T->R compaction at step 7+
        const mult = rShift + smoothExplode * 0.85;
        s.group.position.copy(s.baseOffset).multiplyScalar(mult);
        const targetRotZ = isRState ? 0.28 : -0.04; // ~15 deg allosteric rotation
        s.group.rotation.z = THREE.MathUtils.damp(s.group.rotation.z, targetRotZ, 5, dt);

        s.cartoon.visible = state.mode === "cartoon" || state.mode === "surface";
        s.ballStick.visible = state.mode === "ball-stick";
        s.surface.visible = state.mode === "surface";

        // s3: Heme porphyrin discs scale up & brighten; s4: Fe2+ ions ignite
        const hemeScale = step >= 3 ? (step === 3 ? 1.28 : 1.1) : 0.65;
        s.hemeGroup.scale.setScalar(THREE.MathUtils.damp(s.hemeGroup.scale.x, hemeScale, 6, dt));
        s.porphyrinMat.emissiveIntensity = step >= 3 ? 0.72 : 0.12;
        s.feMat.emissiveIntensity =
          step >= 4 ? (isBound ? 1.35 : 0.95 + Math.sin(elapsed * 5 + idx) * 0.15) : 0.12;

        // s5+: O2 molecules appear & dock progressively
        const outDir = s.baseOffset.clone().normalize();
        const targetO2 = isBound
          ? new THREE.Vector3(0, 0.36, 0)
          : outDir.multiplyScalar(2.05 + Math.sin(elapsed * 2 + idx) * 0.22);
        s.o2Group.position.lerp(targetO2, Math.min(1, dt * 5.5));
        s.o2Group.rotation.y = elapsed * 1.6 + idx;
        s.o2Group.visible = step >= 5 && subVisible;
      });

      setLabLabelsVisible(root, state.showLabels);
      if (step < 3) hemeLabel.visible = false;
    },
  };
}

/* ============================================================================
 * LAB 7: PDB, UniProt & Modeller Homology Modeling (Template -> Target Restraints)
 * ============================================================================ */
export function buildPdbHomologyScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0xf59e0b, 4.0, 44);
  root.add(aura);

  const assembly = new THREE.Group();
  root.add(assembly);

  const count = 28;
  const templatePts: THREE.Vector3[] = [];
  const unfoldedPts: THREE.Vector3[] = [];

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const a = t * Math.PI * 4.5;
    const tp = new THREE.Vector3(
      Math.cos(a) * (1.35 + Math.sin(t * Math.PI) * 0.45),
      (t - 0.5) * 4.1,
      Math.sin(a) * (1.35 + Math.cos(t * Math.PI * 2) * 0.35),
    );
    templatePts.push(tp);

    unfoldedPts.push(
      new THREE.Vector3(
        tp.x + 2.0 + Math.sin(i * 0.9) * 0.65,
        tp.y + Math.cos(i * 0.7) * 0.45,
        tp.z + 0.95,
      ),
    );
  }

  const templateMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.24,
    metalness: 0.3,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.58,
  });
  const templateMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(templatePts), 84, 0.145, 12, false),
    templateMat,
  );
  tagInspectable(templateMesh, {
    title: "PDB Shablon (Template) Kristall Strukturasi",
    category: "wwPDB / mmCIF Etalon",
    detail:
      "Rentgen kristallografiyasi orqali aniqlangan ma’lum 3D struktura — Modeller uchun fazoviy koordinata manbai.",
  });
  assembly.add(templateMesh);

  const tmplLabel = createLabelSprite("PDB Shablon", "#38BDF8", 0.86);
  tmplLabel.position.set(-1.7, 2.45, 0);
  assembly.add(tmplLabel);

  const targetLabel = createLabelSprite("Nishon (Target)", "#F59E0B", 0.86);
  targetLabel.position.set(2.0, 2.45, 0);
  assembly.add(targetLabel);

  const beadGeo = new THREE.SphereGeometry(0.175, 14, 14);
  const springGeo = new THREE.CylinderGeometry(0.028, 0.028, 1, 8);
  const bondGeo = new THREE.CylinderGeometry(0.068, 0.068, 1, 8);

  const targetBeads: THREE.Mesh[] = [];
  const targetBonds: THREE.Mesh[] = [];
  const restraintSprings: THREE.Mesh[] = [];

  const targetGroup = new THREE.Group();
  tagInspectable(targetGroup, {
    title: "Nishon (Target) Oqsil Gomologik Modeli",
    category: "Modeller Natijasi",
    detail:
      "Fazoviy cheklovlar (spatial restraints) va energiya minimizatsiyasi orqali shablonga moslashtirilayotgan yangi oqsil modeli.",
  });
  assembly.add(targetGroup);

  for (let i = 0; i < count; i++) {
    const isCysteine = i === 6 || i === 18;
    const mat = makePbrMaterial(
      isCysteine ? 0xfef08a : 0xf59e0b,
      0.24,
      0.32,
      isCysteine ? 0xeab308 : 0xd97706,
      isCysteine ? 0.7 : 0.22,
    );
    const bead = new THREE.Mesh(beadGeo, mat);
    bead.position.copy(unfoldedPts[i]);
    targetGroup.add(bead);
    targetBeads.push(bead);

    if (i > 0) {
      const bond = new THREE.Mesh(bondGeo, makePbrMaterial(0xfbbf24, 0.34, 0.3));
      targetGroup.add(bond);
      targetBonds.push(bond);
    }

    if (i % 3 === 0) {
      const sp = new THREE.Mesh(springGeo, makePbrMaterial(0x10b981, 0.2, 0.4, 0x10b981, 0.78));
      assembly.add(sp);
      restraintSprings.push(sp);
    }
  }

  const ssBridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 1, 12),
    makePbrMaterial(0xfef08a, 0.16, 0.5, 0xeab308, 0.95),
  );
  tagInspectable(ssBridge, {
    title: "Disulfid (S–S) Kovalent Ko‘prik",
    category: "Strukturaviy Barqarorlik",
    detail:
      "Ikki konservativ sistein (Cys6–Cys18) orasidagi kovalent S–S bog‘ uchlamchi gomologik modelni mustahkamlaydi.",
  });
  assembly.add(ssBridge);

  const ssLabel = createLabelSprite("S–S Ko‘prik", "#FEF08A", 0.78);
  assembly.add(ssLabel);

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 2.0, 9.6],
    cameraTarget: [0, 0, 0],
    update: (elapsed, dt, state) => {
      const step = state.stepNumber || 1;
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4.5, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const seqId = (state.params.seqIdentity ?? 68) / 100;
      const restraint = (state.params.restraintWeight ?? 85) / 100;

      // Exact 10-step homology modeling progression:
      // s1-s2=0, s3=0.18, s4=0.24, s5=0.52, s6=0.84, s7=0.92, s8+=0.98
      const baseConverge =
        step <= 2
          ? 0
          : step === 3
            ? 0.18
            : step === 4
              ? 0.26
              : step === 5
                ? 0.52
                : step === 6
                  ? 0.84
                  : step === 7
                    ? 0.92
                    : 0.99;
      const converge = clamp01(
        baseConverge * (0.72 + seqId * 0.18 + restraint * 0.16) - smoothExplode * 0.55,
      );

      aura.rotation.y = elapsed * (step >= 10 ? 0.25 : 0.14);
      (aura.material as THREE.PointsMaterial).opacity =
        step >= 10 ? 0.62 : 0.1 + smoothStage * 0.34;

      assembly.rotation.y = elapsed * 0.24;
      templateMesh.position.x = -smoothExplode * 1.15;
      // s1: template faint; s2+: PDB template brightens cleanly
      templateMat.opacity = step >= 2 ? 0.68 : 0.2;
      templateMat.emissiveIntensity = step >= 2 ? 0.58 : 0.1;

      const jitterScale = step >= 8 ? 0.015 : 0.095;

      for (let i = 0; i < count; i++) {
        const isLoop = i >= 11 && i <= 15;
        // s7+: loop segment (11-15) smooths completely
        const loopPenalty = isLoop && step < 7 && state.mode !== "loop-refine" ? 0.34 : 0;
        const t = clamp01(converge - loopPenalty);
        _vA.lerpVectors(unfoldedPts[i], templatePts[i], t);
        _vA.x += smoothExplode * 1.15;
        _vA.y += Math.sin(elapsed * 3.5 + i) * jitterScale * (1 - t * 0.7);
        targetBeads[i].position.lerp(_vA, Math.min(1, dt * 6));
      }

      for (let i = 1; i < count; i++) {
        positionCylinderBetween(
          targetBonds[i - 1],
          targetBeads[i - 1].position,
          targetBeads[i].position,
          1,
        );
      }

      // s4-s9: green spatial restraint springs active; s10: springs release after validation
      const showSprings = step >= 4 && step <= 9;
      restraintSprings.forEach((sp, idx) => {
        const bi = idx * 3;
        sp.visible = showSprings;
        if (sp.visible) {
          _vB.copy(templatePts[bi]).setX(templatePts[bi].x - smoothExplode * 1.15);
          positionCylinderBetween(sp, _vB, targetBeads[bi].position, 1);
        }
      });

      // s9+: gold S-S disulfide bridge snaps closed between Cys6 & Cys18
      const showSS = step >= 9;
      ssBridge.visible = showSS;
      if (showSS) {
        positionCylinderBetween(
          ssBridge,
          targetBeads[6].position,
          targetBeads[18].position,
          step >= 10 ? 1.2 + Math.sin(elapsed * 5) * 0.12 : 1.0,
        );
        ssLabel.position
          .addVectors(targetBeads[6].position, targetBeads[18].position)
          .multiplyScalar(0.5);
        ssLabel.position.z += 0.9;
      }

      setLabLabelsVisible(root, state.showLabels);
      if (!showSS) ssLabel.visible = false;
    },
  };
}

/* ============================================================================
 * LAB 8: Dynamic Protein Folding & Thermal Denaturation (AlphaFold pLDDT)
 * ============================================================================ */
export function buildProteinFoldingScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x2563eb, 4.2, 48);
  root.add(aura);

  const proteinGroup = new THREE.Group();
  root.add(proteinGroup);

  const count = 40;
  const unfolded: THREE.Vector3[] = [];
  const secondaryStage: THREE.Vector3[] = [];
  const folded: THREE.Vector3[] = [];
  const isHydrophobic: boolean[] = [];

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    unfolded.push(
      new THREE.Vector3(
        (t - 0.5) * 9.0,
        Math.sin(t * Math.PI * 3.2) * 0.72,
        Math.cos(t * Math.PI * 2.5) * 0.52,
      ),
    );

    // Intermediate secondary-structure helices still extended horizontally
    if (i < 16) {
      const a = i * 1.15;
      secondaryStage.push(
        new THREE.Vector3(-2.6 + Math.cos(a) * 0.56, -1.5 + i * 0.2, Math.sin(a) * 0.56),
      );
    } else if (i < 26) {
      const k = (i - 16) / 9;
      secondaryStage.push(
        new THREE.Vector3(-1.8 + k * 3.6, 1.4 - Math.sin(k * Math.PI) * 0.9, -0.4),
      );
    } else {
      const a = (i - 26) * 1.15;
      secondaryStage.push(
        new THREE.Vector3(2.6 + Math.cos(a) * 0.56, 1.4 - (i - 26) * 0.21, Math.sin(a) * 0.56),
      );
    }

    // Native compact globular fold
    let fx = 0;
    let fy = 0;
    let fz = 0;
    if (i < 16) {
      const a = i * 1.15;
      fx = -1.08 + Math.cos(a) * 0.58;
      fy = -1.55 + i * 0.21;
      fz = Math.sin(a) * 0.58 + 0.45;
    } else if (i < 26) {
      const k = (i - 16) / 9;
      fx = -0.3 + k * 1.3;
      fy = 1.5 - Math.abs(k - 0.5) * 2.2;
      fz = -0.55 + Math.sin(k * Math.PI) * 0.45;
    } else {
      const a = (i - 26) * 1.15;
      fx = 1.05 + Math.cos(a) * 0.58;
      fy = 1.4 - (i - 26) * 0.22;
      fz = Math.sin(a) * 0.58 + 0.35;
    }
    folded.push(new THREE.Vector3(fx, fy, fz));
    isHydrophobic.push(i % 3 === 0 || (i >= 18 && i <= 23));
  }

  const residueGeo = new THREE.SphereGeometry(0.225, 16, 16);
  const bondGeo = new THREE.CylinderGeometry(0.072, 0.072, 1, 10);

  const residues: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; idx: number }[] = [];
  const bonds: THREE.Mesh[] = [];

  for (let i = 0; i < count; i++) {
    const mat = makePbrMaterial(0x3b82f6, 0.26, 0.25, 0x1d4ed8, 0.22);
    const mesh = new THREE.Mesh(residueGeo, mat);
    mesh.position.copy(unfolded[i]);
    tagInspectable(mesh, {
      title: `Aminokislota qoldig‘i #${i + 1} (${isHydrophobic[i] ? "Gidrofob" : "Gidrofil"})`,
      category: i < 16 || i >= 26 ? "α-Spiral Qismi" : "β-Burma / Halqa",
      detail: isHydrophobic[i]
        ? "Qutbsiz yon zanjirli aminokislota — suvli muhitda ichki gidrofob yadroga tortiladi."
        : "Qutbli yon zanjir — erituvchi sirtida joylashib vodorod bog‘lari hosil qiladi.",
    });
    proteinGroup.add(mesh);
    residues.push({ mesh, mat, idx: i });

    if (i > 0) {
      const bond = new THREE.Mesh(bondGeo, makePbrMaterial(0x94a3b8, 0.34, 0.4));
      proteinGroup.add(bond);
      bonds.push(bond);
    }
  }

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.34,
    metalness: 0.1,
    emissive: 0xd97706,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.24,
  });
  const hydroCore = new THREE.Mesh(new THREE.SphereGeometry(1.18, 24, 24), coreMat);
  tagInspectable(hydroCore, {
    title: "Gidrofob Yadro (Hydrophobic Core)",
    category: "Uchlamchi Struktura",
    detail:
      "Oqsilning 3D taxlanishini harakatlantiruvchi asosiy termodinamik kuch — harorat >70°C bo‘lganda parchalanadi.",
  });
  proteinGroup.add(hydroCore);

  const helixNLabel = createLabelSprite("α-Spiral (N)", "#38BDF8", 0.78);
  const betaLabel = createLabelSprite("β-Burma", "#22D3EE", 0.76);
  const coreLabel = createLabelSprite("Gidrofob Yadro", "#F59E0B", 0.82);
  coreLabel.position.set(0, -2.35, 0);
  proteinGroup.add(helixNLabel, betaLabel, coreLabel);

  let smoothFold = 0.14;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 2.0, 10.0],
    cameraTarget: [0, 0, 0],
    update: (elapsed, dt, state) => {
      const step = state.stepNumber || 1;
      const temp = state.params.temperature ?? 37;
      const ph = state.params.solventPh ?? 7.2;
      const hydroDrive = (state.params.hydroDrive ?? 85) / 100;
      const heatDenat = clamp01((temp - 58) / 30);
      const phDenat = clamp01((Math.abs(ph - 7.2) - 1.6) / 3.2);
      const stabilityFactor = clamp01(hydroDrive * (1 - heatDenat * 0.92 - phDenat * 0.55));

      // Overall fold score used for pLDDT coloring & core sizing
      const rawStepFold =
        step === 1
          ? 0.0
          : step === 2
            ? 0.14
            : step === 3
              ? 0.3
              : step === 4
                ? 0.45
                : step === 5
                  ? 0.56
                  : step === 6
                    ? 0.72
                    : step === 7
                      ? 0.86
                      : step >= 8
                        ? 1.0
                        : 0.5;
      const targetFold = clamp01(rawStepFold * stabilityFactor);

      smoothFold = THREE.MathUtils.damp(smoothFold, targetFold, 4.5, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const auraMat = aura.material as THREE.PointsMaterial;
      auraMat.color.setHex(heatDenat > 0.45 ? 0xf97316 : 0x38bdf8);
      auraMat.opacity = heatDenat > 0.45 ? 0.65 : step >= 10 ? 0.6 : 0.12 + smoothFold * 0.38;
      aura.rotation.y = elapsed * (0.14 + heatDenat * 0.65);

      proteinGroup.rotation.y = elapsed * 0.26;
      const thermalJitter = 0.025 + heatDenat * 0.3;

      for (let i = 0; i < count; i++) {
        const isNTerm = i < 16;
        const isBeta = i >= 16 && i < 26;
        const isCTerm = i >= 26;

        // Per-segment 10-step structural folding:
        // s1: flat linear, s2: wave, s3: N-term coils first, s4: C-term coils, s5: beta hairpin, s6-s8: tertiary globule compaction
        let secMix = 0;
        let tertMix = 0;

        if (heatDenat > 0.45) {
          secMix = clamp01(smoothFold / 0.45);
          tertMix = clamp01((smoothFold - 0.45) / 0.55);
        } else if (step === 1) {
          secMix = 0;
          tertMix = 0;
        } else if (step === 2) {
          secMix = 0.22;
          tertMix = 0;
        } else if (step === 3) {
          secMix = isNTerm ? 0.96 : isBeta ? 0.28 : 0.14;
          tertMix = 0;
        } else if (step === 4) {
          secMix = isNTerm || isCTerm ? 1.0 : 0.45;
          tertMix = 0;
        } else if (step === 5) {
          secMix = 1.0;
          tertMix = isBeta ? 0.55 : 0.24;
        } else if (step === 6) {
          secMix = 1.0;
          tertMix = 0.58;
        } else if (step === 7) {
          secMix = 1.0;
          tertMix = 0.84;
        } else {
          secMix = 1.0;
          tertMix = 1.0;
        }

        secMix = clamp01(secMix * stabilityFactor * 1.12);
        tertMix = clamp01(tertMix * stabilityFactor * 1.12);

        _vA.lerpVectors(unfolded[i], secondaryStage[i], secMix);
        if (tertMix > 0.001) {
          _vA.lerp(folded[i], tertMix);
        }

        if (smoothExplode > 0.01) {
          _vA.multiplyScalar(1 + smoothExplode * 0.35);
        }
        _vA.x += Math.sin(elapsed * (3 + heatDenat * 10) + i * 1.3) * thermalJitter;
        _vA.y += Math.cos(elapsed * (3 + heatDenat * 10) + i * 0.9) * thermalJitter;
        residues[i].mesh.position.lerp(_vA, Math.min(1, dt * 6));

        const mat = residues[i].mat;
        if (state.mode === "alphafold") {
          const segFold = isNTerm && step === 3 ? 0.72 : smoothFold;
          const confBoost = step >= 9 && heatDenat < 0.35 ? 1.16 : 1.0;
          const localConf = clamp01(segFold * confBoost * (isBeta ? 0.86 : 1.06));
          if (localConf > 0.78) {
            mat.color.setHex(0x2563eb);
            mat.emissive.setHex(0x1d4ed8);
          } else if (localConf > 0.52) {
            mat.color.setHex(0x38bdf8);
            mat.emissive.setHex(0x0284c7);
          } else if (localConf > 0.28) {
            mat.color.setHex(0xfacc15);
            mat.emissive.setHex(0xca8a04);
          } else {
            mat.color.setHex(0xf97316);
            mat.emissive.setHex(0xc2410c);
          }
        } else if (state.mode === "hydro") {
          if (isHydrophobic[i]) {
            mat.color.setHex(0xf59e0b);
            mat.emissive.setHex(0xd97706);
          } else {
            mat.color.setHex(0x38bdf8);
            mat.emissive.setHex(0x0284c7);
          }
        } else {
          if (smoothFold > 0.65) {
            mat.color.setHex(0x10b981);
            mat.emissive.setHex(0x059669);
          } else if (smoothFold > 0.35) {
            mat.color.setHex(0x22d3ee);
            mat.emissive.setHex(0x0891b2);
          } else {
            mat.color.setHex(0xef4444);
            mat.emissive.setHex(0xb91c1c);
          }
        }
      }

      for (let i = 1; i < count; i++) {
        positionCylinderBetween(
          bonds[i - 1],
          residues[i - 1].mesh.position,
          residues[i].mesh.position,
          1,
        );
      }

      helixNLabel.position.copy(residues[7].mesh.position).add(new THREE.Vector3(-0.7, 1.35, 0));
      betaLabel.position.copy(residues[21].mesh.position).add(new THREE.Vector3(0, 1.25, 0));

      // Step 7+: gold Hydrophobic Core sphere turns on (collapses if heat-denatured)
      const showCore = step >= 7 && smoothFold > 0.52;
      hydroCore.visible = showCore;
      hydroCore.scale.setScalar(0.55 + smoothFold * 0.62);
      coreMat.opacity = smoothFold * 0.32;

      setLabLabelsVisible(root, state.showLabels);
      if (!showCore) coreLabel.visible = false;
      if (step < 3) helixNLabel.visible = false;
      if (step < 5) betaLabel.visible = false;
    },
  };
}

/* ============================================================================
 * LAB 9: RasMol & UCSF ChimeraX Structural Analysis (Lysozyme 1LYZ + Laser Caliper)
 * ============================================================================ */
export function buildRasmolChimeraScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x22d3ee, 4.1, 42);
  root.add(aura);

  const lyzGroup = new THREE.Group();
  root.add(lyzGroup);

  const alphaLobe = new THREE.Group();
  const betaLobe = new THREE.Group();
  lyzGroup.add(alphaLobe, betaLobe);

  const alphaPts: THREE.Vector3[] = [];
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const a = t * Math.PI * 5;
    alphaPts.push(
      new THREE.Vector3(-1.58 + Math.cos(a) * 0.62, (t - 0.5) * 3.1, Math.sin(a) * 0.72),
    );
  }
  const alphaMat = makePbrMaterial(0xec4899, 0.26, 0.28, 0xbe185d, 0.22);
  const alphaRibbon = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(alphaPts), 72, 0.165, 12, false),
    alphaMat,
  );
  const alphaLabel = createLabelSprite("α-Domen", "#EC4899", 0.8);
  alphaLabel.position.set(-1.95, 2.05, 0);
  alphaLobe.add(alphaRibbon, alphaLabel);

  const betaPts: THREE.Vector3[] = [];
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    const zig = i % 2 === 0 ? 0.45 : -0.45;
    betaPts.push(new THREE.Vector3(1.58 + Math.sin(t * Math.PI * 3) * 0.42, (t - 0.5) * 2.8, zig));
  }
  const betaMat = makePbrMaterial(0xf59e0b, 0.26, 0.28, 0xd97706, 0.22);
  const betaRibbon = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(betaPts), 64, 0.155, 12, false),
    betaMat,
  );
  const betaLabel = createLabelSprite("β-Domen", "#F59E0B", 0.8);
  betaLabel.position.set(1.95, 2.05, 0);
  betaLobe.add(betaRibbon, betaLabel);

  const surfMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.45,
    metalness: 0.1,
    transparent: true,
    opacity: 0.22,
  });
  const surfaceShell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.7, 2), surfMat);
  surfaceShell.scale.set(1.18, 0.95, 0.85);
  lyzGroup.add(surfaceShell);

  const glu35 = new THREE.Group();
  const gluCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.33, 18, 18),
    makePbrMaterial(0xef4444, 0.18, 0.35, 0xef4444, 0.8),
  );
  const gluRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.042, 12, 32),
    makePbrMaterial(0xfca5a5, 0.2, 0.5, 0xef4444, 0.65),
  );
  const gluLabel = createLabelSprite("Glu35 (Donor)", "#EF4444", 0.78);
  gluLabel.position.set(-0.2, 0.85, 0.3);
  glu35.add(gluCore, gluRing, gluLabel);
  tagInspectable(glu35, {
    title: "Glu35 — Katalitik Proton Donori",
    category: "1LYZ Faol Markazi",
    detail:
      "Lizotsim faol yorig‘ining gidrofob cho‘ntagida joylashib peptidoglikan glikozid bog‘iga proton uzatadi.",
  });
  alphaLobe.add(glu35);

  const asp52 = new THREE.Group();
  const aspCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.33, 18, 18),
    makePbrMaterial(0x10b981, 0.18, 0.35, 0x10b981, 0.8),
  );
  const aspRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.042, 12, 32),
    makePbrMaterial(0x6ee7b7, 0.2, 0.5, 0x10b981, 0.65),
  );
  const aspLabel = createLabelSprite("Asp52 (Nukleofil)", "#10B981", 0.78);
  aspLabel.position.set(0.2, -0.9, 0.3);
  asp52.add(aspCore, aspRing, aspLabel);
  tagInspectable(asp52, {
    title: "Asp52 — Katalitik Nukleofil",
    category: "1LYZ Faol Markazi",
    detail:
      "Glu35 qarshisida ~5.4 Å masofada joylashib oraliq karbokation holatini elektrostatik barqarorlashtiradi.",
  });
  betaLobe.add(asp52);

  const caliperBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 1, 10),
    makePbrMaterial(0x22d3ee, 0.15, 0.3, 0x06b6d4, 0.95),
  );
  tagInspectable(caliperBeam, {
    title: "ChimeraX Masofa O‘lchagichi (`distance`)",
    category: "Ångstrem O‘lchovi",
    detail:
      "Glu35@OE2 va Asp52@OD2 atomlari orasidagi aniq fazoviy masofani Ångstrem (Å) da o‘lchaydi.",
  });
  lyzGroup.add(caliperBeam);

  const laserLabel = createLabelSprite("Lazer: 5.4 Å", "#22D3EE", 0.76);
  laserLabel.position.set(0, -1.65, 0.4);
  lyzGroup.add(laserLabel);

  const hbondMeshes: THREE.Mesh[] = [];
  const hbGeo = new THREE.CylinderGeometry(0.026, 0.026, 1, 8);
  const hbMat = makePbrMaterial(0xfef08a, 0.2, 0.2, 0xfacc15, 0.9);
  for (let i = 0; i < 8; i++) {
    const hb = new THREE.Mesh(hbGeo, hbMat);
    lyzGroup.add(hb);
    hbondMeshes.push(hb);
  }

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 1.9, 9.0],
    cameraTarget: [0, 0, 0],
    update: (elapsed, dt, state) => {
      const step = state.stepNumber || 1;
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4.5, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const cleft = state.params.cleftAperture ?? 5.4;
      const hCutoff = state.params.hbondCutoff ?? 3.2;
      const surfOp = (state.params.surfaceOpacity ?? 25) / 100;

      aura.rotation.y = elapsed * (step >= 10 ? 0.25 : 0.14);
      (aura.material as THREE.PointsMaterial).opacity = step >= 10 ? 0.6 : 0.1 + smoothStage * 0.3;

      lyzGroup.rotation.y = elapsed * 0.22;

      const lobeShift = ((cleft - 5.4) / 5.4) * 0.65 + smoothExplode * 0.85;
      alphaLobe.position.x = -lobeShift;
      betaLobe.position.x = lobeShift;

      // s1: only left alpha-lobe visible; s2+: right beta-lobe appears forming central cleft
      const showBeta = step >= 2;
      betaLobe.visible = showBeta;
      betaLobe.scale.setScalar(
        THREE.MathUtils.damp(betaLobe.scale.x, showBeta ? 1.0 : 0.01, 6, dt),
      );

      glu35.position.set(-0.78, 0.15, 0.35);
      asp52.position.set(0.78, -0.1, 0.35);

      // s4: Glu35 scales up & pulses; s5: Asp52 also scales up & pulses
      const gluScale = step >= 4 ? 1.2 + Math.sin(elapsed * 4.5) * 0.08 : 0.52;
      const aspScale = step >= 5 ? 1.2 + Math.sin(elapsed * 4.5 + 1.2) * 0.08 : 0.52;
      glu35.scale.setScalar(THREE.MathUtils.damp(glu35.scale.x, gluScale, 6, dt));
      asp52.scale.setScalar(THREE.MathUtils.damp(asp52.scale.x, aspScale, 6, dt));
      gluRing.visible = step >= 4;
      aspRing.visible = step >= 5;

      // s3+: structural color intensity kicks in
      const colorBoost = step >= 3 ? 0.38 : 0.1;
      if (state.mode === "structure") {
        alphaMat.color.setHex(0xec4899);
        alphaMat.emissive.setHex(0xbe185d);
        betaMat.color.setHex(0xf59e0b);
        betaMat.emissive.setHex(0xd97706);
      } else if (state.mode === "hydrophobicity") {
        alphaMat.color.setHex(0xf97316);
        alphaMat.emissive.setHex(0xc2410c);
        betaMat.color.setHex(0x0ea5e9);
        betaMat.emissive.setHex(0x0369a1);
      } else {
        alphaMat.color.setHex(0x94a3b8);
        alphaMat.emissive.setHex(0x334155);
        betaMat.color.setHex(0x60a5fa);
        betaMat.emissive.setHex(0x1d4ed8);
      }
      alphaMat.emissiveIntensity = colorBoost;
      betaMat.emissiveIntensity = colorBoost;

      // s9+: translucent Van-der-Waals molecular surface shell activates
      const showSurface = step >= 9 || surfOp > 0.35;
      surfaceShell.visible = showSurface && (step >= 9 || surfOp > 0.02);
      surfMat.opacity = (step >= 9 ? Math.max(0.26, surfOp) : surfOp) * 0.5;

      // s6+: ChimeraX distance laser caliper beam ignites between Glu35 and Asp52
      const showLaser = step >= 6;
      caliperBeam.visible = showLaser;
      if (showLaser) {
        _vA.copy(glu35.position).add(alphaLobe.position);
        _vB.copy(asp52.position).add(betaLobe.position);
        positionCylinderBetween(
          caliperBeam,
          _vA,
          _vB,
          step === 6 ? 1.35 + Math.sin(elapsed * 6) * 0.15 : 1.15,
        );
      }

      // s7: central 4 gold H-bonds (idx 2..5); s8+: all H-bonds up to hbondCutoff
      const maxHbByCutoff = Math.min(8, Math.max(2, Math.round((hCutoff - 2.1) * 4.5)));
      hbondMeshes.forEach((hb, idx) => {
        const visibleByStep =
          step === 7 ? idx >= 2 && idx <= 5 : step >= 8 ? idx < maxHbByCutoff : false;
        hb.visible = visibleByStep;
        if (hb.visible) {
          const y = (idx - 3.5) * 0.55;
          _vA.set(-1.1 - lobeShift, y, Math.sin(idx) * 0.4);
          _vB.set(1.1 + lobeShift, y + 0.15, Math.cos(idx) * 0.4);
          positionCylinderBetween(hb, _vA, _vB, 1);
        }
      });

      setLabLabelsVisible(root, state.showLabels);
      if (!showBeta) betaLabel.visible = false;
      if (step < 4) gluLabel.visible = false;
      if (step < 5) aspLabel.visible = false;
      if (!showLaser) laserLabel.visible = false;
    },
  };
}

/* ============================================================================
 * LAB 10: AutoDock Vina Molecular Docking (Receptor Pocket + Grid Box + Ligand + H-Bonds)
 * ============================================================================ */
export function buildMolecularDockingScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x10b981, 4.3, 50);
  root.add(aura);

  const chamberGroup = new THREE.Group();
  root.add(chamberGroup);

  // 1. Sculpted Receptor Binding Pocket
  const receptorGroup = new THREE.Group();
  const pocketProfile = [
    new THREE.Vector2(0.01, -1.65),
    new THREE.Vector2(1.45, -1.55),
    new THREE.Vector2(2.35, -0.85),
    new THREE.Vector2(2.55, 0.25),
    new THREE.Vector2(1.95, 0.55),
    new THREE.Vector2(1.42, -0.35),
    new THREE.Vector2(0.95, -0.95),
    new THREE.Vector2(0.01, -1.05),
  ];
  const receptorMat = makePbrMaterial(0x1d4ed8, 0.34, 0.22, 0x1e3a8a, 0.24);
  const pocketBowl = new THREE.Mesh(new THREE.LatheGeometry(pocketProfile, 40), receptorMat);
  pocketBowl.position.y = -0.35;
  receptorGroup.add(pocketBowl);

  const leftJawPts: THREE.Vector3[] = [];
  const rightJawPts: THREE.Vector3[] = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const a = t * Math.PI * 3.5;
    leftJawPts.push(
      new THREE.Vector3(-2.15 + Math.cos(a) * 0.32, -0.8 + t * 2.1, Math.sin(a) * 0.38),
    );
    rightJawPts.push(
      new THREE.Vector3(2.15 + Math.cos(a) * 0.32, -0.8 + t * 2.1, Math.sin(a) * 0.38),
    );
  }
  const leftJaw = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftJawPts), 48, 0.185, 12, false),
    makePbrMaterial(0x38bdf8, 0.28, 0.28, 0x0284c7, 0.22),
  );
  const rightJaw = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightJawPts), 48, 0.185, 12, false),
    makePbrMaterial(0x38bdf8, 0.28, 0.28, 0x0284c7, 0.22),
  );
  receptorGroup.add(leftJaw, rightJaw);

  const anchorPositions = [
    new THREE.Vector3(-1.15, -0.35, 0.65),
    new THREE.Vector3(1.15, -0.35, 0.65),
    new THREE.Vector3(0.0, -0.95, -0.85),
    new THREE.Vector3(0.0, -0.45, 1.15),
  ];
  const anchorRefs: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }[] = [];
  anchorPositions.forEach((pos, idx) => {
    const aMat = makePbrMaterial(0x60a5fa, 0.22, 0.3, 0x3b82f6, 0.5);
    const anchor = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), aMat);
    anchor.position.copy(pos);
    tagInspectable(anchor, {
      title: `Retseptor Faol Qoldig‘i #${idx + 1}`,
      category: "Faol Cho‘ntak (Binding Site)",
      detail:
        "Ligandning qutbli guruhlari bilan vodorod bog‘lari va elektrostatik kontaktlar hosil qiluvchi qoldiq.",
    });
    receptorGroup.add(anchor);
    anchorRefs.push({ mesh: anchor, mat: aMat });
  });

  const receptorLabel = createLabelSprite("Retseptor Cho‘ntagi", "#38BDF8", 0.88);
  receptorLabel.position.set(0, -2.2, 0);
  receptorGroup.add(receptorLabel);

  tagInspectable(pocketBowl, {
    title: "Retseptor Oqsil Faol Cho‘ntagi (PDBQT)",
    category: "Nishon Makromolekula",
    detail:
      "Ligand yaqinlashganda induced-fit konformatsion o‘zgarish orqali kompleks barqarorligini oshiradi.",
  });
  chamberGroup.add(receptorGroup);

  // 2. AutoDock Grid Box Wireframe Cage + Label
  const gridEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 3.4, 3.8));
  const gridBox = new THREE.LineSegments(
    gridEdges,
    new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78 }),
  );
  gridBox.position.y = 0.25;
  const gridLabel = createLabelSprite("AutoDock Grid Box", "#22D3EE", 0.8);
  gridLabel.position.set(2.4, 2.05, 0);
  chamberGroup.add(gridBox, gridLabel);

  // 3. Composite Multi-Atom Small-Molecule Ligand
  const ligandGroup = new THREE.Group();
  const ringMat = makePbrMaterial(0x10b981, 0.2, 0.35, 0x059669, 0.42);
  const aromaticRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.105, 12, 6), ringMat);
  aromaticRing.rotation.x = Math.PI / 2;
  ligandGroup.add(aromaticRing);

  const pharmaSpec = [
    { pos: new THREE.Vector3(-0.92, 0.05, 0.35), color: 0xef4444, r: 0.22 },
    { pos: new THREE.Vector3(0.92, 0.05, 0.35), color: 0x3b82f6, r: 0.22 },
    { pos: new THREE.Vector3(0, -0.35, -0.78), color: 0xf59e0b, r: 0.24 },
    { pos: new THREE.Vector3(0, 0.25, 0.85), color: 0xec4899, r: 0.21 },
  ];
  const ligandAtomPositions: THREE.Vector3[] = [];
  const bondGeo = new THREE.CylinderGeometry(0.062, 0.062, 1, 10);

  pharmaSpec.forEach((p) => {
    const atom = new THREE.Mesh(
      new THREE.SphereGeometry(p.r, 16, 16),
      makePbrMaterial(p.color, 0.2, 0.35, p.color, 0.5),
    );
    atom.position.copy(p.pos);
    ligandGroup.add(atom);

    const stick = new THREE.Mesh(bondGeo, makePbrMaterial(0xe2e8f0, 0.3, 0.6));
    positionCylinderBetween(stick, new THREE.Vector3(0, 0, 0), p.pos, 1);
    ligandGroup.add(stick);
    ligandAtomPositions.push(p.pos);
  });

  const inhibitorCap = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.44, 0),
    makePbrMaterial(0xf97316, 0.24, 0.4, 0xea580c, 0.45),
  );
  inhibitorCap.position.set(0, 0.72, 0);
  inhibitorCap.visible = false;
  ligandGroup.add(inhibitorCap);

  const ligandLabel = createLabelSprite("Ligand (PDBQT)", "#10B981", 0.82);
  ligandLabel.position.set(0, 1.15, 0);
  ligandGroup.add(ligandLabel);

  tagInspectable(ligandGroup, {
    title: "Kichik Molekula — Ligand (PDBQT)",
    category: "Dori Nomzodi / Farmakofor",
    detail:
      "Aromatik halqa va qutbli donor/akseptor guruhlardan iborat ligand. Torsiya burchagi 0° da maksimal affinlik (ΔG) beradi.",
  });
  chamberGroup.add(ligandGroup);

  // 4. Dynamic Hydrogen Bond Bridges + Binding Affinity Pulse Ring
  const hbondMat = makePbrMaterial(0x10b981, 0.16, 0.3, 0x10b981, 0.95);
  const hbondGeo = new THREE.CylinderGeometry(0.044, 0.044, 1, 10);
  const hbondMeshes = anchorPositions.map(() => {
    const m = new THREE.Mesh(hbondGeo, hbondMat);
    m.visible = false;
    chamberGroup.add(m);
    return m;
  });

  const affinityRingMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
  });
  const affinityRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.18, 40), affinityRingMat);
  affinityRing.rotation.x = -Math.PI / 2;
  affinityRing.position.y = -0.25;
  chamberGroup.add(affinityRing);

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 3.1, 9.2],
    cameraTarget: [0, 0.15, 0],
    update: (elapsed, dt, state) => {
      const step = state.stepNumber || 1;
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4.5, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const gridSize = state.params.gridSize ?? 22;
      const ligandAngleDeg = state.params.ligandAngle ?? 0;
      const angleRad = THREE.MathUtils.degToRad(ligandAngleDeg);

      aura.rotation.y = elapsed * (step >= 10 ? 0.28 : 0.16);
      (aura.material as THREE.PointsMaterial).opacity = step >= 10 ? 0.62 : step >= 8 ? 0.36 : 0.12;

      chamberGroup.rotation.y = elapsed * 0.18;

      // s2+: 4 Binding Site anchor spheres brighten & scale up
      anchorRefs.forEach(({ mesh, mat }, idx) => {
        const aScale =
          step >= 2 ? (step === 2 ? 1.28 + Math.sin(elapsed * 5 + idx) * 0.08 : 1.08) : 0.55;
        mesh.scale.setScalar(THREE.MathUtils.damp(mesh.scale.x, aScale, 6, dt));
        mat.emissiveIntensity = step >= 2 ? 0.95 : 0.12;
      });

      // s4+: AutoDock Grid Box wireframe ignites
      const showGrid = step >= 4;
      const gridScale = gridSize / 22;
      gridBox.visible = showGrid;
      gridBox.scale.setScalar(THREE.MathUtils.damp(gridBox.scale.x, gridScale, 6, dt));

      // Exact 10-step Ligand trajectory:
      // s1-s2: hidden; s3-s4: hovers at upper entry (2.75); s5: descends halfway (1.15) searching; s6+: seats in pocket (-0.22)
      const showLigand = step >= 3;
      ligandGroup.visible = showLigand;
      const dockProgress = step <= 4 ? 0 : step === 5 ? 0.54 : 1.0;
      const targetY = THREE.MathUtils.lerp(2.75, -0.22, dockProgress) + smoothExplode * 1.45;
      ligandGroup.position.y = THREE.MathUtils.damp(ligandGroup.position.y, targetY, 5.5, dt);
      ligandGroup.position.x =
        step === 5
          ? Math.sin(elapsed * 2.6) * 0.36
          : Math.sin(elapsed * 1.6) * 0.18 * (1 - dockProgress);
      const searchRot = step === 5 ? Math.sin(elapsed * 2.8) * 0.65 : 0;
      ligandGroup.rotation.y = THREE.MathUtils.damp(
        ligandGroup.rotation.y,
        angleRad + searchRot,
        6,
        dt,
      );
      ligandGroup.rotation.z = Math.sin(elapsed * 1.5) * 0.16 * (1 - dockProgress);

      inhibitorCap.visible = state.mode === "inhibitor";
      if (state.mode === "redocking") {
        ringMat.color.setHex(0x22d3ee);
        ringMat.emissive.setHex(0x0891b2);
      } else if (state.mode === "inhibitor") {
        ringMat.color.setHex(0xf97316);
        ringMat.emissive.setHex(0xc2410c);
      } else {
        ringMat.color.setHex(0x10b981);
        ringMat.emissive.setHex(0x059669);
      }

      // s7+: Induced-fit helical jaw contraction gently embraces ligand
      const fitClose = (step >= 7 ? 0.32 : 0) - smoothExplode * 0.65;
      leftJaw.position.x = THREE.MathUtils.damp(leftJaw.position.x, fitClose, 5.5, dt);
      rightJaw.position.x = THREE.MathUtils.damp(rightJaw.position.x, -fitClose, 5.5, dt);

      // s8: first 2 primary emerald H-bonds snap on; s9+: all 4 emerald H-bonds close (modulated by ligandAngle)
      const anglePenalty = Math.abs(ligandAngleDeg) / 90;
      hbondMeshes.forEach((hb, idx) => {
        const bondActive =
          smoothExplode < 0.3 &&
          (step === 8 ? idx < 2 : step >= 9 ? anglePenalty < 0.65 || idx < 2 : false);
        hb.visible = bondActive;
        if (bondActive) {
          _vA.copy(anchorPositions[idx]);
          _vB
            .copy(ligandAtomPositions[idx])
            .applyEuler(ligandGroup.rotation)
            .add(ligandGroup.position);
          positionCylinderBetween(hb, _vA, _vB, 1.15);
        }
      });

      // s10: expanding emerald affinity confirmation pulse ring
      const showWave = step >= 10 && anglePenalty < 0.45;
      affinityRing.visible = showWave;
      if (showWave) {
        const wp = (elapsed * 0.8) % 1;
        affinityRing.scale.setScalar(1 + wp * 1.9);
        affinityRingMat.opacity = (1 - wp) * 0.6;
      }

      setLabLabelsVisible(root, state.showLabels);
      if (!showGrid) gridLabel.visible = false;
      if (!showLigand) ligandLabel.visible = false;
    },
  };
}
