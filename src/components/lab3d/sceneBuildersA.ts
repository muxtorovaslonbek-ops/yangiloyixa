import * as THREE from "three";

export interface SimRuntimeState {
  stage: number;
  mode: string;
  params: Record<string, number>;
  exploded: boolean;
  showLabels: boolean;
}

export interface InspectInfo {
  title: string;
  detail: string;
  category: string;
}

export interface LabSceneInstance {
  root: THREE.Group;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  update: (elapsed: number, dt: number, state: SimRuntimeState) => void;
}

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function tagInspectable(obj: THREE.Object3D, info: InspectInfo): void {
  obj.userData.inspectInfo = info;
}

export function findInspectInfo(obj: THREE.Object3D | null): InspectInfo | null {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (curr.userData && curr.userData.inspectInfo) {
      return curr.userData.inspectInfo as InspectInfo;
    }
    curr = curr.parent;
  }
  return null;
}

export function makePbrMaterial(
  color: number,
  roughness = 0.35,
  metalness = 0.15,
  emissive = 0x000000,
  emissiveIntensity = 0,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive,
    emissiveIntensity,
  });
}

/**
 * Crisp high-DPI floating 3D label sprite rendered via offscreen CanvasTexture.
 * Tagged with `userData.isLabLabel = true` so visibility can be toggled cleanly.
 */
export function createLabelSprite(text: string, accentHex = "#38BDF8", scale = 1.0): THREE.Sprite {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const fontSize = 30;
  const padX = 24;
  const dotSpace = 22;

  canvas.width = 512;
  canvas.height = 96;

  if (ctx) {
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    const metrics = ctx.measureText(text);
    const boxW = Math.min(500, Math.max(150, Math.ceil(metrics.width + padX * 2 + dotSpace)));
    const boxH = 62;
    const x0 = Math.floor((canvas.width - boxW) / 2);
    const y0 = Math.floor((canvas.height - boxH) / 2);
    const r = 16;

    // Rounded dark high-contrast plate
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0);
    ctx.lineTo(x0 + boxW - r, y0);
    ctx.quadraticCurveTo(x0 + boxW, y0, x0 + boxW, y0 + r);
    ctx.lineTo(x0 + boxW, y0 + boxH - r);
    ctx.quadraticCurveTo(x0 + boxW, y0 + boxH, x0 + boxW - r, y0 + boxH);
    ctx.lineTo(x0 + r, y0 + boxH);
    ctx.quadraticCurveTo(x0, y0 + boxH, x0, y0 + boxH - r);
    ctx.lineTo(x0, y0 + r);
    ctx.quadraticCurveTo(x0, y0, x0 + r, y0);
    ctx.closePath();

    ctx.fillStyle = "rgba(7, 11, 20, 0.90)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = accentHex;
    ctx.stroke();

    // Accent indicator dot
    ctx.beginPath();
    ctx.arc(x0 + 22, y0 + boxH / 2, 7, 0, Math.PI * 2);
    ctx.fillStyle = accentHex;
    ctx.fill();

    // Crisp white label text
    ctx.fillStyle = "#F8FAFC";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(text, x0 + 38, y0 + boxH / 2 + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.55 * scale, 0.48 * scale, 1);
  sprite.renderOrder = 10;
  sprite.userData.isLabLabel = true;
  return sprite;
}

/**
 * Lightweight orbiting reaction particle halo that intensifies as the reaction completes.
 */
export function createReactionAura(colorHex = 0x38bdf8, radius = 3.6, count = 48): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2 * 3;
    const r = radius * (0.65 + (i % 7) * 0.08);
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = ((i % 9) - 4) * 0.42;
    positions[i * 3 + 2] = Math.sin(theta) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: colorHex,
    size: 0.11,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

export function setLabLabelsVisible(root: THREE.Object3D, visible: boolean): void {
  root.traverse((obj) => {
    if (obj.userData && obj.userData.isLabLabel) {
      obj.visible = visible;
    }
  });
}

export function positionCylinderBetween(
  mesh: THREE.Mesh,
  a: THREE.Vector3,
  b: THREE.Vector3,
  radiusScale = 1,
): void {
  _mid.addVectors(a, b).multiplyScalar(0.5);
  _dir.subVectors(b, a);
  const len = Math.max(0.001, _dir.length());
  _dir.normalize();
  _quat.setFromUnitVectors(_up, _dir);
  mesh.position.copy(_mid);
  mesh.quaternion.copy(_quat);
  mesh.scale.set(radiusScale, len, radiusScale);
}

/**
 * Grounded optical laboratory stage disc with concentric precision measurement rings.
 */
export function createOpticalLabStage(isSoftwareGl: boolean): THREE.Group {
  const stageGroup = new THREE.Group();

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0c1426,
    roughness: 0.78,
    metalness: 0.25,
  });
  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 9.4, 0.28, 48), baseMat);
  baseDisc.position.y = -2.85;
  baseDisc.receiveShadow = !isSoftwareGl;
  stageGroup.add(baseDisc);

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    roughness: 0.32,
    metalness: 0.65,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.16,
  });
  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(8.85, 0.048, 12, 64), rimMat);
  outerRim.rotation.x = Math.PI / 2;
  outerRim.position.y = -2.7;
  stageGroup.add(outerRim);

  const ringRadii = [2.4, 4.8, 7.0];
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.17,
  });
  for (const r of ringRadii) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.022, r + 0.022, 64), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -2.69;
    stageGroup.add(ring);
  }

  return stageGroup;
}

export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      geometries.add(mesh.geometry);
    }
    const sprite = obj as THREE.Sprite;
    if (sprite.isSprite && sprite.material) {
      materials.add(sprite.material);
    } else if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        for (const m of mesh.material) materials.add(m);
      } else {
        materials.add(mesh.material);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => {
    const withMaps = m as THREE.MeshStandardMaterial;
    if (withMaps.map) withMaps.map.dispose();
    if (withMaps.normalMap) withMaps.normalMap.dispose();
    if (withMaps.roughnessMap) withMaps.roughnessMap.dispose();
    if (withMaps.emissiveMap) withMaps.emissiveMap.dispose();
    m.dispose();
  });
}

/* ============================================================================
 * LAB 1: INSDC & Entrez Molecular Database Knowledge Network (6-Stage)
 * ============================================================================ */
export function buildInsdcDatabaseScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x38bdf8, 4.4, 54);
  root.add(aura);

  // Central Entrez query core
  const coreGroup = new THREE.Group();
  const coreMat = makePbrMaterial(0x0ea5e9, 0.22, 0.65, 0x0284c7, 0.5);
  const coreSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), coreMat);
  coreGroup.add(coreSphere);

  const coreRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.055, 16, 48),
    makePbrMaterial(0x38bdf8, 0.25, 0.7, 0x38bdf8, 0.4),
  );
  const coreRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.66, 0.042, 16, 48),
    makePbrMaterial(0x2dd4bf, 0.25, 0.7, 0x14b8a6, 0.35),
  );
  coreRing2.rotation.x = Math.PI / 3;
  coreGroup.add(coreRing1, coreRing2);

  const coreLabel = createLabelSprite("NCBI Entrez", "#38BDF8", 1.02);
  coreLabel.position.set(0, 1.85, 0);
  root.add(coreLabel);

  tagInspectable(coreGroup, {
    title: "NCBI Entrez Qidiruv Yadrosi",
    category: "Markaziy Integratsiya",
    detail:
      "Barcha nukleotid, oqsil, 3D struktura va PubMed bibliografik bazalarini Boolean (AND/OR/NOT) operatorlari orqali bog‘lovchi qidiruv tizimi.",
  });
  root.add(coreGroup);

  // Boolean filter halo ring + expanding sync pulse wave
  const filterHaloMat = makePbrMaterial(0x10b981, 0.25, 0.5, 0x10b981, 0.6);
  const filterHalo = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.052, 14, 64), filterHaloMat);
  filterHalo.rotation.x = Math.PI / 2;
  tagInspectable(filterHalo, {
    title: "Boolean & MeSH Filtr Halqasi",
    category: "Qidiruv Filtri",
    detail:
      "AND (kesishma), OR (birlashma) va NOT (istisno) operatorlari bilan mos yozuvlarni saralaydi.",
  });
  root.add(filterHalo);

  const syncWaveMat = new THREE.MeshBasicMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
  });
  const syncWave = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.38, 48), syncWaveMat);
  syncWave.rotation.x = -Math.PI / 2;
  root.add(syncWave);

  // 6 Database Orbital Stations
  const dbDefs = [
    {
      name: "GenBank",
      fullTitle: "GenBank (NCBI • AQSh)",
      cat: "INSDC • Birlamchi Nukleotid",
      color: 0x3b82f6,
      hex: "#3B82F6",
      angle: 0,
      minStage: 0.26,
      detail:
        "AQSh NCBI tomonidan yuritiladigan birlamchi nukleotid ketma-ketliklar va RefSeq (NM_000207) bazasi.",
      shape: "dna",
    },
    {
      name: "ENA (Yevropa)",
      fullTitle: "ENA (EMBL-EBI)",
      cat: "INSDC • Yevropa Arxivi",
      color: 0x06b6d4,
      hex: "#06B6D4",
      angle: Math.PI / 3,
      minStage: 0.44,
      detail:
        "Yevropa nukleotid arxivi — GenBank va DDBJ bilan har 24 soatda avtomatik sinxronlanadi.",
      shape: "ring",
    },
    {
      name: "DDBJ (Yaponiya)",
      fullTitle: "DDBJ (Yaponiya)",
      cat: "INSDC • Osiyo Arxivi",
      color: 0x14b8a6,
      hex: "#14B8A6",
      angle: (2 * Math.PI) / 3,
      minStage: 0.44,
      detail: "Yaponiya DNK ma’lumotlar banki — xalqaro INSDC konsorsiumining uchinchi ustuni.",
      shape: "capsule",
    },
    {
      name: "UniProtKB",
      fullTitle: "UniProtKB / Swiss-Prot (P01308)",
      cat: "Ikkilamchi Oqsil Bazasi",
      color: 0xa855f7,
      hex: "#A855F7",
      angle: Math.PI,
      minStage: 0.76,
      detail:
        "Ekspert tasdiqlagan oqsil ketma-ketliklari, signal peptidi, A/B zanjirlar va S–S bog‘lar annotatsiyasi.",
      shape: "coil",
    },
    {
      name: "wwPDB (4INS)",
      fullTitle: "wwPDB / RCSB PDB",
      cat: "3D Kristall Struktura",
      color: 0xf59e0b,
      hex: "#F59E0B",
      angle: (4 * Math.PI) / 3,
      minStage: 0.92,
      detail:
        "Rentgen kristallografiya, YaMR va Cryo-EM orqali aniqlangan 3D makromolekula koordinatalari.",
      shape: "crystal",
    },
    {
      name: "PubMed",
      fullTitle: "PubMed (MEDLINE)",
      cat: "Bibliografik Baza",
      color: 0xec4899,
      hex: "#EC4899",
      angle: (5 * Math.PI) / 3,
      minStage: 0.62,
      detail:
        "37 milliondan ortiq biotibbiyot maqolalari va MeSH atamalari bo‘yicha ilmiy qidiruv tizimi.",
      shape: "prism",
    },
  ];

  interface DbNodeRef {
    group: THREE.Group;
    label: THREE.Sprite;
    baseAngle: number;
    minStage: number;
    mat: THREE.MeshStandardMaterial;
    packet: THREE.Mesh;
    conduit: THREE.Mesh;
    index: number;
  }

  const nodes: DbNodeRef[] = [];
  const conduitGeo = new THREE.CylinderGeometry(0.036, 0.036, 1, 10);
  const packetGeo = new THREE.SphereGeometry(0.16, 14, 14);

  dbDefs.forEach((def, idx) => {
    const nodeGroup = new THREE.Group();
    const mat = makePbrMaterial(def.color, 0.26, 0.45, def.color, 0.2);

    let mainMesh: THREE.Mesh;
    if (def.shape === "crystal") {
      mainMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), mat);
    } else if (def.shape === "ring") {
      mainMesh = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.16, 16, 32), mat);
    } else if (def.shape === "capsule") {
      mainMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.52, 8, 16), mat);
    } else if (def.shape === "coil") {
      mainMesh = new THREE.Mesh(new THREE.TorusKnotGeometry(0.36, 0.11, 48, 10), mat);
    } else if (def.shape === "prism") {
      mainMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.72, 6), mat);
    } else {
      mainMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.54, 0), mat);
    }
    nodeGroup.add(mainMesh);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.032, 12, 32),
      makePbrMaterial(0xe2e8f0, 0.35, 0.65, def.color, 0.25),
    );
    halo.rotation.x = Math.PI / 2;
    nodeGroup.add(halo);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 0.35, 16),
      makePbrMaterial(0x334155, 0.5, 0.5),
    );
    pedestal.position.y = -0.8;
    nodeGroup.add(pedestal);

    tagInspectable(nodeGroup, {
      title: def.fullTitle,
      category: def.cat,
      detail: def.detail,
    });
    root.add(nodeGroup);

    const label = createLabelSprite(def.name, def.hex, 0.88);
    root.add(label);

    const conduit = new THREE.Mesh(
      conduitGeo,
      makePbrMaterial(def.color, 0.4, 0.3, def.color, 0.22),
    );
    root.add(conduit);

    const packet = new THREE.Mesh(packetGeo, makePbrMaterial(0xffffff, 0.12, 0.2, def.color, 0.95));
    root.add(packet);

    nodes.push({
      group: nodeGroup,
      label,
      baseAngle: def.angle,
      minStage: def.minStage,
      mat,
      packet,
      conduit,
      index: idx,
    });
  });

  // INSDC triangle ring connecting GenBank - ENA - DDBJ
  const insdcLinkGeo = new THREE.CylinderGeometry(0.026, 0.026, 1, 8);
  const insdcLinkMat = makePbrMaterial(0x2dd4bf, 0.2, 0.5, 0x14b8a6, 0.65);
  const insdcLinks = [
    new THREE.Mesh(insdcLinkGeo, insdcLinkMat),
    new THREE.Mesh(insdcLinkGeo, insdcLinkMat),
    new THREE.Mesh(insdcLinkGeo, insdcLinkMat),
  ];
  insdcLinks.forEach((l) => root.add(l));

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 5.4, 10.6],
    cameraTarget: [0, 0.1, 0],
    update: (elapsed, dt, state) => {
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const syncRate = state.params.syncRate ?? 65;
      const crossLinks = state.params.crossLinks ?? 6;
      const orbitSpeed = 0.1 + (syncRate / 100) * 0.24;

      aura.rotation.y = elapsed * 0.16;
      (aura.material as THREE.PointsMaterial).opacity = 0.15 + smoothStage * 0.45;

      coreGroup.rotation.y = elapsed * 0.38;
      coreRing1.rotation.z = elapsed * 0.65;
      coreRing2.rotation.y = -elapsed * 0.48;
      coreMat.emissiveIntensity = 0.35 + smoothStage * 0.65 + Math.sin(elapsed * 3) * 0.08;

      // Sync pulse wave expands outward when INSDC sync or full integration active
      const wavePhase = (elapsed * 0.65) % 1;
      syncWave.visible = smoothStage >= 0.45;
      syncWave.scale.setScalar(1 + wavePhase * 3.4);
      syncWaveMat.opacity = (1 - wavePhase) * 0.42 * smoothStage;

      if (state.mode === "AND") {
        filterHaloMat.color.setHex(0x10b981);
        filterHaloMat.emissive.setHex(0x10b981);
      } else if (state.mode === "OR") {
        filterHaloMat.color.setHex(0x38bdf8);
        filterHaloMat.emissive.setHex(0x38bdf8);
      } else {
        filterHaloMat.color.setHex(0xf59e0b);
        filterHaloMat.emissive.setHex(0xf59e0b);
      }
      filterHalo.visible = smoothStage >= 0.58;
      filterHalo.position.y = Math.sin(elapsed * 1.6) * 0.65;
      const haloScale = 0.88 + smoothStage * 0.22 + smoothExplode * 0.25;
      filterHalo.scale.set(haloScale, haloScale, 1);

      const radius = 3.85 + smoothExplode * 1.3;

      nodes.forEach((n, idx) => {
        const angle = n.baseAngle + elapsed * orbitSpeed * 0.3;
        const yOff = Math.sin(elapsed * 1.1 + idx * 1.1) * 0.24 + (idx < 3 ? 0.28 : -0.18);
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        n.group.position.set(x, yOff, z);
        n.group.rotation.y = elapsed * 0.5 + idx;

        n.label.position.set(x, yOff + 1.15, z);

        const isExcluded = state.mode === "NOT" && idx === 5 && smoothStage >= 0.6;
        const isStageActive = smoothStage >= n.minStage && idx < crossLinks;
        const isActive =
          !isExcluded && (isStageActive || (state.mode === "OR" && smoothStage >= 0.65));

        n.mat.emissiveIntensity = isExcluded ? 0.02 : isActive ? 0.62 : 0.08;
        const targetNodeScale = isExcluded ? 0.65 : isActive ? 1.08 : 0.86;
        n.group.scale.setScalar(THREE.MathUtils.damp(n.group.scale.x, targetNodeScale, 5, dt));

        _vA.set(0, 0, 0);
        _vB.set(x, yOff, z);
        positionCylinderBetween(n.conduit, _vA, _vB, isActive ? 1.35 : 0.35);
        n.conduit.visible = !isExcluded && smoothStage >= 0.24;

        const t = (elapsed * (0.45 + syncRate / 120) + idx * 0.17) % 1;
        n.packet.visible = isActive;
        n.packet.position.lerpVectors(_vA, _vB, idx % 2 === 0 ? t : 1 - t);
      });

      // INSDC triangle bridges between GenBank(0), ENA(1), DDBJ(2)
      const insdcSynced = smoothStage >= 0.46;
      const triPairs: [number, number][] = [
        [0, 1],
        [1, 2],
        [2, 0],
      ];
      insdcLinks.forEach((link, idx) => {
        link.visible = insdcSynced;
        if (insdcSynced) {
          const [a, b] = triPairs[idx];
          positionCylinderBetween(link, nodes[a].group.position, nodes[b].group.position, 1);
        }
      });

      setLabLabelsVisible(root, state.showLabels);
    },
  };
}

/* ============================================================================
 * LAB 2: BLAST Sequence Alignment, Two-Hit Seed & HSP Extension (6-Stage)
 * ============================================================================ */
export function buildBlastAlignmentScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x10b981, 4.6, 44);
  root.add(aura);

  const strandCount = 18;
  const spacing = 0.56;
  const startX = -((strandCount - 1) * spacing) / 2;

  const queryGroup = new THREE.Group();
  const subjectGroup = new THREE.Group();
  const bridgesGroup = new THREE.Group();
  root.add(queryGroup, subjectGroup, bridgesGroup);

  const qPts: THREE.Vector3[] = [];
  const sPts: THREE.Vector3[] = [];
  for (let i = 0; i < strandCount; i++) {
    const x = startX + i * spacing;
    qPts.push(new THREE.Vector3(x, 1.4 + Math.sin(i * 0.45) * 0.16, Math.cos(i * 0.45) * 0.18));
    sPts.push(new THREE.Vector3(x, -1.4 + Math.sin(i * 0.45) * 0.16, Math.cos(i * 0.45) * 0.18));
  }

  const qBackbone = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(qPts), 64, 0.095, 12, false),
    makePbrMaterial(0x38bdf8, 0.28, 0.35, 0x0284c7, 0.25),
  );
  const sBackbone = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sPts), 64, 0.095, 12, false),
    makePbrMaterial(0x818cf8, 0.28, 0.35, 0x4f46e5, 0.25),
  );
  queryGroup.add(qBackbone);
  subjectGroup.add(sBackbone);

  const qLabel = createLabelSprite("Query (5′→3′)", "#38BDF8", 0.92);
  qLabel.position.set(startX - 0.1, 2.25, 0);
  queryGroup.add(qLabel);

  const sLabel = createLabelSprite("Subject (Baza)", "#818CF8", 0.92);
  sLabel.position.set(startX - 0.1, -2.2, 0);
  subjectGroup.add(sLabel);

  tagInspectable(queryGroup, {
    title: "So‘rov (Query) FASTA Zanjiri",
    category: "Kirish ketma-ketligi",
    detail:
      "Foydalanuvchi kiritgan noma’lum nukleotid yoki oqsil ketma-ketligi (DUST/SEG filtri qo‘llangan).",
  });
  tagInspectable(subjectGroup, {
    title: "Nishon (Subject) Baza Zanjiri",
    category: "Gomologik nomzod",
    detail:
      "GenBank / RefSeq bazasidan Two-Hit k-mer urug‘lar orqali topilgan gomologik ketma-ketlik.",
  });

  const residueGeo = new THREE.SphereGeometry(0.2, 16, 16);
  const bridgeGeo = new THREE.CylinderGeometry(0.055, 0.055, 1, 10);
  const barGeo = new THREE.BoxGeometry(0.25, 1, 0.25);

  const qSpheres: THREE.Mesh[] = [];
  const sSpheres: THREE.Mesh[] = [];
  const bridges: {
    mesh: THREE.Mesh;
    mat: THREE.MeshStandardMaterial;
    scoreBar: THREE.Mesh;
    barMat: THREE.MeshStandardMaterial;
    idx: number;
  }[] = [];

  const basePalette = [0x38bdf8, 0x10b981, 0xf59e0b, 0xec4899];

  for (let i = 0; i < strandCount; i++) {
    const qs = new THREE.Mesh(residueGeo, makePbrMaterial(basePalette[i % 4], 0.26, 0.25));
    const ss = new THREE.Mesh(residueGeo, makePbrMaterial(basePalette[i % 4], 0.26, 0.25));
    qs.position.copy(qPts[i]);
    ss.position.copy(sPts[i]);
    queryGroup.add(qs);
    subjectGroup.add(ss);
    qSpheres.push(qs);
    sSpheres.push(ss);

    const bMat = makePbrMaterial(0x10b981, 0.22, 0.3, 0x10b981, 0.45);
    const bridge = new THREE.Mesh(bridgeGeo, bMat);
    bridgesGroup.add(bridge);

    const barMat = makePbrMaterial(0x22d3ee, 0.28, 0.4, 0x06b6d4, 0.35);
    const scoreBar = new THREE.Mesh(barGeo, barMat);
    scoreBar.position.set(startX + i * spacing, -2.5, -1.55);
    bridgesGroup.add(scoreBar);

    bridges.push({ mesh: bridge, mat: bMat, scoreBar, barMat, idx: i });
  }

  const hspLabel = createLabelSprite("HSP Ball Ustunlari", "#10B981", 0.84);
  hspLabel.position.set(0, -1.0, -1.7);
  root.add(hspLabel);

  // Sliding k-mer Seed Scanner Gate
  const scannerGroup = new THREE.Group();
  const scanMat = makePbrMaterial(0x22d3ee, 0.18, 0.7, 0x06b6d4, 0.72);
  const scanFrame = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.065, 14, 48), scanMat);
  scanFrame.rotation.y = Math.PI / 2;
  scannerGroup.add(scanFrame);
  const scanInner = new THREE.Mesh(
    new THREE.TorusGeometry(1.56, 0.035, 12, 48),
    makePbrMaterial(0xfbbf24, 0.2, 0.6, 0xf59e0b, 0.6),
  );
  scanInner.rotation.y = Math.PI / 2;
  scannerGroup.add(scanInner);
  const scanLabel = createLabelSprite("k-mer Seed", "#22D3EE", 0.82);
  scanLabel.position.set(0, 2.35, 0);
  scannerGroup.add(scanLabel);
  tagInspectable(scannerGroup, {
    title: "BLAST k-mer Seed Skaner Halqasi",
    category: "Evristik Qidiruv",
    detail:
      "Zanjir bo‘ylab k uzunlikdagi so‘zlar (k-mer) va Two-Hit urug‘larni topib HSP kengayishini boshlaydi.",
  });
  root.add(scannerGroup);

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 2.4, 10.2],
    cameraTarget: [0, 0, 0],
    update: (elapsed, dt, state) => {
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const mutationRate = state.params.mutationRate ?? 12;
      const wordSize = state.params.wordSize ?? 7;

      aura.rotation.y = -elapsed * 0.14;
      (aura.material as THREE.PointsMaterial).opacity = smoothStage >= 0.8 ? 0.55 : 0.12;

      const sep = 1.4 - smoothStage * 0.44 + smoothExplode * 0.95;
      queryGroup.position.y = sep - 1.4;
      subjectGroup.position.y = -(sep - 1.4);

      scannerGroup.visible = smoothStage >= 0.24;
      const targetSweepX =
        smoothStage < 0.46
          ? Math.sin(elapsed * (1.4 + wordSize * 0.07)) * 3.9
          : smoothStage < 0.68
            ? Math.sin(elapsed * 0.6) * 0.4
            : Math.sin(elapsed * 0.8) * 3.4;
      scannerGroup.position.x = THREE.MathUtils.damp(scannerGroup.position.x, targetSweepX, 5, dt);
      scanFrame.rotation.x = elapsed * 0.9;

      const beadScale = state.mode === "blastp" ? 1.24 : state.mode === "blastx" ? 1.12 : 0.98;
      const hspSpan = clamp01((smoothStage - 0.44) / 0.34);

      bridges.forEach((b, i) => {
        const isMismatch = (i * 7 + 3) % 100 < mutationRate * 1.9;
        const distFromCenter = Math.abs(i - (strandCount - 1) / 2) / (strandCount / 2);
        const hspReached = smoothStage >= 0.48 && distFromCenter <= hspSpan * 1.15;

        qSpheres[i].scale.setScalar(beadScale);
        sSpheres[i].scale.setScalar(beadScale);

        _vA.copy(qPts[i]).add(queryGroup.position);
        _vB.copy(sPts[i]).add(subjectGroup.position);

        b.mesh.visible = hspReached;
        if (hspReached) {
          const pulse = smoothStage >= 0.92 ? 1 + Math.sin(elapsed * 5 + i * 0.4) * 0.16 : 1;
          positionCylinderBetween(b.mesh, _vA, _vB, (isMismatch ? 0.6 : 1.22) * pulse);
          if (isMismatch) {
            b.mat.color.setHex(0xf59e0b);
            b.mat.emissive.setHex(0xd97706);
            b.mat.emissiveIntensity = 0.42;
            b.barMat.color.setHex(0xf59e0b);
          } else {
            b.mat.color.setHex(0x10b981);
            b.mat.emissive.setHex(0x059669);
            b.mat.emissiveIntensity = 0.72;
            b.barMat.color.setHex(0x10b981);
          }
        }

        const showBars = smoothStage >= 0.78 && hspReached;
        const barH = showBars ? (isMismatch ? 0.38 : 1.55) : 0.12;
        b.scoreBar.scale.y = THREE.MathUtils.damp(b.scoreBar.scale.y, barH, 6, dt);
        b.scoreBar.position.y = -2.55 + b.scoreBar.scale.y * 0.5;
      });

      setLabLabelsVisible(root, state.showLabels);
    },
  };
}

/* ============================================================================
 * LAB 3: ORF Search on 3D DNA Double Helix + Ribosome Polypeptide Synthesis
 * ============================================================================ */
export function buildOrfScannerScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x10b981, 4.3, 42);
  root.add(aura);

  const helixGroup = new THREE.Group();
  root.add(helixGroup);

  const bpCount = 26;
  const helixLen = 9.4;
  const radius = 1.05;
  const ptsA: THREE.Vector3[] = [];
  const ptsB: THREE.Vector3[] = [];

  for (let i = 0; i < bpCount; i++) {
    const t = i / (bpCount - 1);
    const x = (t - 0.5) * helixLen;
    const angle = t * Math.PI * 4.4;
    ptsA.push(new THREE.Vector3(x, Math.cos(angle) * radius, Math.sin(angle) * radius));
    ptsB.push(
      new THREE.Vector3(x, Math.cos(angle + Math.PI) * radius, Math.sin(angle + Math.PI) * radius),
    );
  }

  const backboneA = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 96, 0.115, 12, false),
    makePbrMaterial(0x38bdf8, 0.26, 0.35, 0x0284c7, 0.25),
  );
  const backboneB = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 96, 0.115, 12, false),
    makePbrMaterial(0x6366f1, 0.26, 0.35, 0x4338ca, 0.25),
  );
  helixGroup.add(backboneA, backboneB);

  const rungGeo = new THREE.CylinderGeometry(0.058, 0.058, 1, 10);
  const rungs: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; index: number }[] = [];
  for (let i = 0; i < bpCount; i++) {
    const isStart = i >= 4 && i <= 6;
    const isStop = i >= 20 && i <= 22;
    const color = isStart ? 0x10b981 : isStop ? 0xef4444 : i % 2 === 0 ? 0x38bdf8 : 0xa78bfa;
    const mat = makePbrMaterial(color, 0.28, 0.25, color, isStart || isStop ? 0.8 : 0.15);
    const rung = new THREE.Mesh(rungGeo, mat);
    positionCylinderBetween(rung, ptsA[i], ptsB[i], isStart || isStop ? 1.6 : 1);
    helixGroup.add(rung);
    rungs.push({ mesh: rung, mat, index: i });
  }

  tagInspectable(helixGroup, {
    title: "DNK Qo‘sh Spirali (5′→3′ va 3′→5′)",
    category: "Nukleotid Matritsasi",
    detail:
      "Yashil triplet — ATG (Start kodon), qizil triplet — TAA/TAG/TGA (Stop kodon), oralig‘i esa Ochiq O‘qish Ramkasi (ORF).",
  });

  // Start Beacon & Stop Gate Markers with crisp 3D labels
  const startBeacon = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.065, 14, 40),
    makePbrMaterial(0x10b981, 0.2, 0.5, 0x10b981, 0.85),
  );
  startBeacon.rotation.y = Math.PI / 2;
  startBeacon.position.x = ptsA[5].x;
  tagInspectable(startBeacon, {
    title: "ATG Start Kodoni (Metionin)",
    category: "Translyatsiya Boshlanishi",
    detail:
      "Ochiq o‘qish ramkasining (ORF) 5′ boshlang‘ich nuqtasi — ribosoma aynan shu tripletda ishga tushadi.",
  });
  root.add(startBeacon);

  const startLabel = createLabelSprite("ATG (Start)", "#10B981", 0.86);
  startLabel.position.set(ptsA[5].x, -2.0, 0);
  root.add(startLabel);

  const stopGate = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.065, 14, 40),
    makePbrMaterial(0xef4444, 0.2, 0.5, 0xef4444, 0.85),
  );
  stopGate.rotation.y = Math.PI / 2;
  stopGate.position.x = ptsA[21].x;
  tagInspectable(stopGate, {
    title: "STOP Kodon (TAA / TAG / TGA)",
    category: "Terminatsiya Nuqtasi",
    detail: "Oqsillar sintezi shu tripletda to‘xtaydi va ORF ning 3′ chegarasi yopiladi.",
  });
  root.add(stopGate);

  const stopLabel = createLabelSprite("STOP (TAA/TAG)", "#EF4444", 0.86);
  stopLabel.position.set(ptsA[21].x, -2.0, 0);
  root.add(stopLabel);

  // Composite 3D Ribosome Scanner + Label
  const ribosomeGroup = new THREE.Group();
  const largeSub = new THREE.Mesh(
    new THREE.SphereGeometry(0.78, 20, 20),
    makePbrMaterial(0xf59e0b, 0.3, 0.25, 0xd97706, 0.28),
  );
  largeSub.scale.set(1.25, 0.95, 1.15);
  largeSub.position.y = 1.5;
  const smallSub = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 18, 18),
    makePbrMaterial(0xfbbf24, 0.34, 0.2, 0xb45309, 0.22),
  );
  smallSub.scale.set(1.15, 0.82, 1.05);
  smallSub.position.y = -1.34;
  const riboRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.048, 12, 36),
    makePbrMaterial(0xfde68a, 0.25, 0.6, 0xf59e0b, 0.5),
  );
  riboRing.rotation.y = Math.PI / 2;
  const riboLabel = createLabelSprite("Ribosoma", "#F59E0B", 0.84);
  riboLabel.position.set(0, 2.55, 0);
  ribosomeGroup.add(largeSub, smallSub, riboRing, riboLabel);
  tagInspectable(ribosomeGroup, {
    title: "Ribosoma O‘qish Kompleksi",
    category: "Translyatsiya Mashinasi",
    detail:
      "Tanlangan o‘qish ramkasida (+1, +2, +3 yoki -1) har 3 nukleotidni 1 aminokislotaga o‘girib polipeptid sintezlaydi.",
  });
  root.add(ribosomeGroup);

  // Emerging nascent polypeptide chain pearls
  const peptidePearls: THREE.Mesh[] = [];
  const pearlGeo = new THREE.SphereGeometry(0.18, 14, 14);
  const pearlPalette = [0x10b981, 0x14b8a6, 0x38bdf8, 0xf59e0b, 0xec4899];
  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(
      pearlGeo,
      makePbrMaterial(
        pearlPalette[i % pearlPalette.length],
        0.24,
        0.2,
        pearlPalette[i % pearlPalette.length],
        0.32,
      ),
    );
    p.visible = false;
    ribosomeGroup.add(p);
    peptidePearls.push(p);
  }

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0, 2.6, 10.2],
    cameraTarget: [0, 0.2, 0],
    update: (elapsed, dt, state) => {
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      aura.rotation.y = elapsed * 0.12;
      (aura.material as THREE.PointsMaterial).opacity = 0.12 + smoothStage * 0.4;

      const frameShift =
        state.mode === "+1" ? 0 : state.mode === "+2" ? 0.48 : state.mode === "+3" ? 0.96 : Math.PI;
      helixGroup.rotation.x = THREE.MathUtils.damp(
        helixGroup.rotation.x,
        elapsed * 0.22 + frameShift,
        4,
        dt,
      );

      const stopX =
        state.mode === "+1" ? ptsA[21].x : state.mode === "-1" ? ptsA[16].x : ptsA[12].x;
      stopGate.position.x = THREE.MathUtils.damp(stopGate.position.x, stopX, 5, dt);
      stopLabel.position.x = stopGate.position.x;

      const startXPos = ptsA[5].x;
      // 6-stage ribosome movement: 0.16 left edge -> 0.34 approaching -> 0.52 locked on ATG -> 0.70 elongating -> 0.86 near stop -> 1.0 stop release
      let targetRiboX = ptsA[0].x;
      if (smoothStage < 0.46) {
        targetRiboX = THREE.MathUtils.lerp(
          ptsA[0].x,
          startXPos - 0.35,
          clamp01((smoothStage - 0.14) / 0.32),
        );
      } else if (smoothStage < 0.6) {
        targetRiboX = startXPos;
      } else {
        targetRiboX = THREE.MathUtils.lerp(
          startXPos,
          stopGate.position.x,
          clamp01((smoothStage - 0.58) / 0.4),
        );
      }

      ribosomeGroup.position.x = THREE.MathUtils.damp(ribosomeGroup.position.x, targetRiboX, 5, dt);
      largeSub.position.y = 1.5 + smoothExplode * 0.85;
      smallSub.position.y = -1.34 - smoothExplode * 0.85;

      const activePearls =
        smoothStage < 0.55
          ? 0
          : Math.min(peptidePearls.length, Math.floor(((smoothStage - 0.52) / 0.48) * 16));
      peptidePearls.forEach((p, idx) => {
        p.visible = idx < activePearls;
        if (p.visible) {
          const angle = idx * 0.62 + elapsed * 0.9;
          const releaseLift = smoothStage >= 0.95 ? 0.55 : 0;
          p.position.set(
            -idx * 0.14 - 0.12,
            2.15 + idx * 0.15 + smoothExplode * 0.85 + releaseLift,
            Math.sin(angle) * 0.36,
          );
        }
      });

      rungs.forEach((r) => {
        const isInOrf =
          r.mesh.position.x >= startXPos - 0.2 && r.mesh.position.x <= stopGate.position.x + 0.2;
        if (r.index >= 4 && r.index <= 6) {
          r.mat.emissiveIntensity = smoothStage >= 0.45 ? 0.95 + Math.sin(elapsed * 5) * 0.2 : 0.4;
        } else if (isInOrf && smoothStage >= 0.52) {
          r.mat.emissiveIntensity = 0.55;
        } else {
          r.mat.emissiveIntensity = 0.08;
        }
      });

      setLabLabelsVisible(root, state.showLabels);
    },
  };
}

/* ============================================================================
 * LAB 4: NCBI ORF Finder — 6-Frame Cylindrical Genome Map & SmartBLAST Beam
 * ============================================================================ */
export function buildOrfFinderMapScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x2dd4bf, 4.4, 42);
  root.add(aura);

  const coreGroup = new THREE.Group();
  const coreAxis = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 6.2, 32, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0x0f1d38,
      roughness: 0.52,
      metalness: 0.48,
      side: THREE.DoubleSide,
    }),
  );
  coreAxis.rotation.z = Math.PI / 2;
  coreGroup.add(coreAxis);

  const genomeLabel = createLabelSprite("6-Ramkali Genom", "#38BDF8", 0.9);
  genomeLabel.position.set(-1.6, 2.55, 0);
  root.add(genomeLabel);

  const frameColors = [0x10b981, 0x38bdf8, 0x6366f1, 0xf59e0b, 0xec4899, 0x14b8a6];
  const frameNames = ["+1 ramka", "+2 ramka", "+3 ramka", "-1 ramka", "-2 ramka", "-3 ramka"];

  interface OrfBarRef {
    mesh: THREE.Mesh;
    mat: THREE.MeshStandardMaterial;
    ntLength: number;
    isPrimary: boolean;
    baseRadius: number;
    angle: number;
  }

  const orfBars: OrfBarRef[] = [];
  const orfDefs = [
    { frame: 0, start: -2.5, len: 3.9, nt: 420, primary: true },
    { frame: 0, start: 1.8, len: 0.85, nt: 110, primary: false },
    { frame: 1, start: -1.8, len: 1.6, nt: 195, primary: false },
    { frame: 1, start: 0.6, len: 1.1, nt: 135, primary: false },
    { frame: 2, start: -2.2, len: 1.2, nt: 145, primary: false },
    { frame: 2, start: 0.1, len: 2.1, nt: 260, primary: false },
    { frame: 3, start: -1.4, len: 2.5, nt: 310, primary: false },
    { frame: 4, start: -2.6, len: 0.9, nt: 95, primary: false },
    { frame: 4, start: 0.9, len: 1.4, nt: 175, primary: false },
    { frame: 5, start: -0.9, len: 1.9, nt: 220, primary: false },
  ];

  orfDefs.forEach((d, idx) => {
    const angle = (d.frame / 6) * Math.PI * 2;
    const mat = makePbrMaterial(
      d.primary ? 0x10b981 : frameColors[d.frame],
      0.24,
      0.35,
      d.primary ? 0x10b981 : frameColors[d.frame],
      d.primary ? 0.6 : 0.22,
    );
    const bar = new THREE.Mesh(new THREE.BoxGeometry(d.len, 0.28, 0.28), mat);
    bar.position.set(d.start + d.len / 2, Math.cos(angle) * 1.6, Math.sin(angle) * 1.6);
    bar.rotation.x = -angle;
    tagInspectable(bar, {
      title: d.primary
        ? `ORF1 — Asosiy Gen (${d.nt} nt)`
        : `Nomzod ORF #${idx + 1} (${frameNames[d.frame]})`,
      category: d.primary ? "Tasdiqlangan Kodlovchi Ramka" : "6-Ramkali Nomzod",
      detail: d.primary
        ? "Eng uzun ochiq o‘qish ramkasi (ORF1). Minimal uzunlik filtridan o‘tib SmartBLAST orqali haqiqiy oqsilga mosligi tasdiqlanadi."
        : `Uzunligi ${d.nt} nt. Minimal uzunlik slayderini oshirganda qisqa tasodifiy ORF lar avtomatik chiqarib tashlanadi.`,
    });
    coreGroup.add(bar);
    orfBars.push({
      mesh: bar,
      mat,
      ntLength: d.nt,
      isPrimary: d.primary,
      baseRadius: 1.6,
      angle,
    });
  });

  root.add(coreGroup);

  const gateRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.06, 14, 48),
    makePbrMaterial(0x38bdf8, 0.2, 0.65, 0x0ea5e9, 0.65),
  );
  gateRing.rotation.y = Math.PI / 2;
  const gateLabel = createLabelSprite("Filtr (nt)", "#38BDF8", 0.8);
  gateLabel.position.set(0, -2.55, 0);
  tagInspectable(gateRing, {
    title: "Minimal Uzunlik Filtr Darvozasi",
    category: "ORFfinder Parametri",
    detail:
      "Belgilangan minimal nukleotid (nt) chegarasidan qisqa tasodifiy ORF larni ajratib olib tashlaydi.",
  });
  root.add(gateRing, gateLabel);

  const smartGroup = new THREE.Group();
  smartGroup.position.set(4.6, 0.3, 0);
  const smartMat = makePbrMaterial(0x2dd4bf, 0.22, 0.35, 0x14b8a6, 0.45);
  const smartProtein = new THREE.Mesh(new THREE.TorusKnotGeometry(0.76, 0.18, 72, 14), smartMat);
  const smartHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.22, 0.04, 12, 36),
    makePbrMaterial(0x10b981, 0.2, 0.6, 0x10b981, 0.6),
  );
  const smartLabel = createLabelSprite("SmartBLAST Etalon", "#10B981", 0.88);
  smartLabel.position.set(0, 1.75, 0);
  smartGroup.add(smartProtein, smartHalo, smartLabel);
  tagInspectable(smartGroup, {
    title: "SmartBLAST Etalon Oqsil Domeni",
    category: "Genni Tasdiqlash",
    detail:
      "Translyatsiya qilingan ORF1 RefSeq bazasidagi tasdiqlangan oqsil oilasi bilan taqqoslanib haqiqiy gen ekani isbotlanadi.",
  });
  root.add(smartGroup);

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 1, 10),
    makePbrMaterial(0x10b981, 0.2, 0.3, 0x10b981, 0.9),
  );
  root.add(beam);

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0.6, 2.9, 10.4],
    cameraTarget: [0.8, 0, 0],
    update: (elapsed, dt, state) => {
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const minNt = state.params.minOrfNt ?? 150;
      aura.rotation.y = elapsed * 0.15;
      (aura.material as THREE.PointsMaterial).opacity = 0.12 + smoothStage * 0.42;

      coreGroup.rotation.x = elapsed * 0.24;

      const showGate = smoothStage >= 0.44;
      gateRing.visible = showGate;
      gateRing.position.x = -2.8 + clamp01((smoothStage - 0.4) / 0.5) * 5.2;
      gateLabel.position.x = gateRing.position.x;

      orfBars.forEach((b) => {
        const revealed = smoothStage >= 0.24 || b.isPrimary;
        const passes = smoothStage < 0.48 || b.ntLength >= minNt || b.isPrimary;
        const liftPrimary = b.isPrimary && smoothStage >= 0.65 ? 0.42 : 0;
        const r = b.baseRadius + smoothExplode * 0.78 + liftPrimary;
        b.mesh.position.y = Math.cos(b.angle) * r;
        b.mesh.position.z = Math.sin(b.angle) * r;

        const targetScale = !revealed ? 0.05 : passes ? (b.isPrimary ? 1.32 : 1.0) : 0.22;
        b.mesh.scale.y = THREE.MathUtils.damp(b.mesh.scale.y, targetScale, 6, dt);
        b.mesh.scale.z = THREE.MathUtils.damp(b.mesh.scale.z, targetScale, 6, dt);
        b.mat.emissiveIntensity = !passes ? 0.02 : b.isPrimary ? 0.82 : 0.25;
      });

      const showSmart = smoothStage >= 0.78;
      smartGroup.visible = showSmart;
      smartProtein.rotation.y = elapsed * 0.72;
      smartProtein.rotation.x = elapsed * 0.42;
      smartHalo.rotation.z = -elapsed * 0.55;
      const smartScale = THREE.MathUtils.damp(smartGroup.scale.x, showSmart ? 1 : 0.15, 5, dt);
      smartGroup.scale.setScalar(smartScale);

      beam.visible = smoothStage >= 0.92;
      if (beam.visible) {
        _vA.set(1.65, 0.3, 0);
        _vB.set(3.65, 0.3, 0);
        positionCylinderBetween(beam, _vA, _vB, 1.1 + Math.sin(elapsed * 5) * 0.18);
      }

      setLabLabelsVisible(root, state.showLabels);
      if (!showGate) gateLabel.visible = false;
      if (!showSmart) smartLabel.visible = false;
    },
  };
}

/* ============================================================================
 * LAB 5: Multiple Sequence Alignment (MSA) & 3D Phylogenetic Tree (6-Stage)
 * ============================================================================ */
export function buildMsaPhylogenyScene(): LabSceneInstance {
  const root = new THREE.Group();
  const aura = createReactionAura(0x38bdf8, 5.0, 46);
  root.add(aura);

  // Left: 5-row x 12-column 3D MSA Alignment Rack
  const msaGroup = new THREE.Group();
  msaGroup.position.set(-2.7, 0, 0);
  root.add(msaGroup);

  const msaLabel = createLabelSprite("MSA Tekislash", "#10B981", 0.9);
  msaLabel.position.set(0, 2.35, 0);
  msaGroup.add(msaLabel);

  const rows = 5;
  const cols = 12;
  const blockGeo = new THREE.BoxGeometry(0.32, 0.32, 0.25);
  const conservedCols = new Set([1, 2, 5, 6, 9, 10]);
  const resColors = [0x38bdf8, 0x10b981, 0xf59e0b, 0xa855f7, 0xec4899];

  interface MsaBlock {
    mesh: THREE.Mesh;
    mat: THREE.MeshStandardMaterial;
    row: number;
    col: number;
    conserved: boolean;
    initialJitterX: number;
  }

  const msaBlocks: MsaBlock[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const conserved = conservedCols.has(c);
      const color = conserved ? 0x10b981 : resColors[(r * 3 + c) % resColors.length];
      const mat = makePbrMaterial(color, 0.28, 0.25, color, conserved ? 0.35 : 0.08);
      const mesh = new THREE.Mesh(blockGeo, mat);
      const jitter = (((r * 5 + c * 3) % 7) - 3) * 0.2;
      mesh.position.set((c - cols / 2) * 0.42 + jitter, (rows / 2 - r) * 0.58 - 0.28, 0);
      msaGroup.add(mesh);
      msaBlocks.push({ mesh, mat, row: r, col: c, conserved, initialJitterX: jitter });
    }
  }
  tagInspectable(msaGroup, {
    title: "MSA Ko‘p Martalik Tekislash Matritsasi",
    category: "Clustal Omega / T-Coffee",
    detail:
      "5 ta gomologik ketma-ketlik ustunma-ustun tekislangan. Yorqin yashil ustunlar 100% konservativ (*) hududlardir.",
  });

  // Right: 3D Branching Phylogenetic Tree
  const treeGroup = new THREE.Group();
  treeGroup.position.set(2.4, 0, 0);
  root.add(treeGroup);

  const treeLabel = createLabelSprite("Filogenetik Daraxt", "#38BDF8", 0.9);
  treeLabel.position.set(0.9, 2.55, 0);
  treeGroup.add(treeLabel);

  const nodeGeo = new THREE.SphereGeometry(0.21, 16, 16);
  const branchGeo = new THREE.CylinderGeometry(0.058, 0.058, 1, 10);

  const rootPos = new THREE.Vector3(-1.4, 0, 0);
  const cladeAPos = new THREE.Vector3(0.0, 1.05, 0.25);
  const cladeBPos = new THREE.Vector3(0.15, -0.95, -0.25);
  const subCladePos = new THREE.Vector3(1.15, 1.45, 0.4);

  const leavesBase = [
    new THREE.Vector3(2.4, 1.9, 0.55),
    new THREE.Vector3(2.4, 1.0, 0.25),
    new THREE.Vector3(2.4, 0.15, -0.1),
    new THREE.Vector3(2.4, -0.85, -0.4),
    new THREE.Vector3(2.4, -1.75, -0.15),
  ];
  const leafLabels = ["H. sapiens", "P. troglodytes", "M. musculus", "G. gallus", "D. rerio"];
  const leafFullNames = [
    "Homo sapiens (Inson)",
    "Pan troglodytes (Shimpanze)",
    "Mus musculus (Sichqon)",
    "Gallus gallus (Tovuq)",
    "Danio rerio (Zebra-baliq)",
  ];
  const leafHexes = ["#38BDF8", "#10B981", "#F59E0B", "#A855F7", "#EC4899"];

  const internalNodes = [rootPos, cladeAPos, cladeBPos, subCladePos];
  const internalMeshes: THREE.Mesh[] = internalNodes.map((pos, idx) => {
    const m = new THREE.Mesh(
      nodeGeo,
      makePbrMaterial(
        idx === 0 ? 0xf59e0b : 0x22d3ee,
        0.22,
        0.45,
        idx === 0 ? 0xf59e0b : 0x06b6d4,
        0.6,
      ),
    );
    m.position.copy(pos);
    tagInspectable(m, {
      title: idx === 0 ? "Umumiy Ajdod Tuguni (Root)" : `Ichki Klada Tuguni #${idx} (Bootstrap)`,
      category: "Filogenetik Tugun",
      detail:
        "Bootstrap qayta tanlash usuli (≥70%) bilan statistik barqarorligi tasdiqlangan evolyutsion ajralish nuqtasi.",
    });
    treeGroup.add(m);
    return m;
  });

  const rootLabel = createLabelSprite("Root", "#F59E0B", 0.68);
  rootLabel.position.set(-1.4, -0.58, 0);
  treeGroup.add(rootLabel);

  const leafSprites: THREE.Sprite[] = [];
  const leafMeshes: THREE.Mesh[] = leavesBase.map((pos, idx) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 16),
      makePbrMaterial(resColors[idx], 0.24, 0.3, resColors[idx], 0.38),
    );
    m.position.copy(pos);
    tagInspectable(m, {
      title: leafFullNames[idx],
      category: "Takson (Barg Tugun)",
      detail:
        "MSA matritsasidagi gomologik ketma-ketlik asosida filogenetik daraxtda joylashtirilgan organizm.",
    });
    treeGroup.add(m);

    const sp = createLabelSprite(leafLabels[idx], leafHexes[idx], 0.72);
    treeGroup.add(sp);
    leafSprites.push(sp);
    return m;
  });

  const branchMeshes = Array.from({ length: 8 }, () => {
    const bm = new THREE.Mesh(branchGeo, makePbrMaterial(0x38bdf8, 0.28, 0.4, 0x0284c7, 0.3));
    treeGroup.add(bm);
    return bm;
  });

  // Bootstrap rings on internal nodes (shown at step 6)
  const bootRings = [cladeAPos, cladeBPos, subCladePos].map(() => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.032, 10, 28),
      makePbrMaterial(0x10b981, 0.2, 0.5, 0x10b981, 0.85),
    );
    treeGroup.add(ring);
    return ring;
  });

  let smoothStage = 0.16;
  let smoothExplode = 0;

  return {
    root,
    cameraPosition: [0.4, 2.3, 11.2],
    cameraTarget: [0.4, 0, 0],
    update: (elapsed, dt, state) => {
      smoothStage = THREE.MathUtils.damp(smoothStage, state.stage, 4, dt);
      smoothExplode = THREE.MathUtils.damp(smoothExplode, state.exploded ? 1 : 0, 5, dt);

      const evoDiv = (state.params.evoDivergence ?? 35) / 35;
      const alignProgress = clamp01((smoothStage - 0.22) / 0.3);
      const conservedReveal = clamp01((smoothStage - 0.58) / 0.18);

      aura.rotation.y = elapsed * 0.12;
      (aura.material as THREE.PointsMaterial).opacity = 0.12 + smoothStage * 0.42;

      msaGroup.position.x = -2.8 - smoothExplode * 0.85;
      treeGroup.position.x = 2.35 + smoothExplode * 0.85;

      msaBlocks.forEach((b) => {
        const targetX = (b.col - cols / 2) * 0.42 + b.initialJitterX * (1 - alignProgress);
        b.mesh.position.x = THREE.MathUtils.damp(b.mesh.position.x, targetX, 6, dt);
        b.mesh.position.z =
          b.conserved && conservedReveal > 0.2
            ? (Math.sin(elapsed * 2.5 + b.col) * 0.14 + 0.26) * conservedReveal
            : 0;
        b.mat.emissiveIntensity = b.conserved ? 0.15 + conservedReveal * 0.75 : 0.06;
      });

      const treeGrow = clamp01((smoothStage - 0.68) / 0.24);
      const modeStretch = state.mode === "UPGMA" ? 0.92 : state.mode === "ML" ? 1.15 : 1.0;
      const stretchX = 0.55 + evoDiv * 0.48 * modeStretch;

      treeGroup.rotation.y = Math.sin(elapsed * 0.42) * 0.2;

      const curPoints = [
        rootPos,
        _vA
          .copy(cladeAPos)
          .setX(cladeAPos.x * stretchX)
          .clone(),
        _vA
          .copy(cladeBPos)
          .setX(cladeBPos.x * stretchX)
          .clone(),
        _vA
          .copy(subCladePos)
          .setX(subCladePos.x * stretchX)
          .clone(),
      ];

      internalMeshes.forEach((m, idx) => {
        m.position.copy(curPoints[idx]);
        const s = idx === 0 ? (smoothStage >= 0.28 ? 1 : 0.15) : treeGrow;
        m.scale.setScalar(Math.max(0.01, s));
      });

      const showBoot = smoothStage >= 0.92;
      bootRings.forEach((ring, idx) => {
        ring.visible = showBoot;
        ring.position.copy(curPoints[idx + 1]);
        ring.rotation.y = elapsed * 2.2 + idx;
      });

      const curLeaves = leavesBase.map((lp, idx) => {
        const p = lp.clone();
        p.x = lp.x * stretchX;
        if (state.mode === "UPGMA") {
          p.x = 2.25 * stretchX;
        } else {
          p.x += (idx % 2 === 0 ? 0.16 : -0.18) * evoDiv;
        }
        leafMeshes[idx].position.copy(p);
        leafMeshes[idx].scale.setScalar(Math.max(0.01, treeGrow));
        leafSprites[idx].position.set(p.x + 1.05, p.y, p.z);
        return p;
      });

      const dynPairs: [THREE.Vector3, THREE.Vector3][] = [
        [curPoints[0], curPoints[1]],
        [curPoints[0], curPoints[2]],
        [curPoints[1], curPoints[3]],
        [curPoints[3], curLeaves[0]],
        [curPoints[3], curLeaves[1]],
        [curPoints[1], curLeaves[2]],
        [curPoints[2], curLeaves[3]],
        [curPoints[2], curLeaves[4]],
      ];

      branchMeshes.forEach((bm, idx) => {
        bm.visible = treeGrow > 0.05;
        const [p0, p1] = dynPairs[idx];
        _vB.lerpVectors(p0, p1, treeGrow);
        positionCylinderBetween(bm, p0, _vB, 1);
      });

      setLabLabelsVisible(root, state.showLabels);
      if (treeGrow < 0.35) {
        leafSprites.forEach((sp) => {
          sp.visible = false;
        });
      }
    },
  };
}
