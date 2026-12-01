import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Layers,
  MousePointerClick,
  RotateCcw,
  RotateCw,
  Tag,
  X,
} from "lucide-react";
import type { LabSceneType } from "@/data/bioinformatikaLabSimulations";
import {
  buildBlastAlignmentScene,
  buildInsdcDatabaseScene,
  buildMsaPhylogenyScene,
  buildOrfFinderMapScene,
  buildOrfScannerScene,
  createOpticalLabStage,
  disposeObject3D,
  findInspectInfo,
  type InspectInfo,
  type LabSceneInstance,
  type SimRuntimeState,
} from "@/components/lab3d/sceneBuildersA";
import {
  buildMacromolecule3DScene,
  buildMolecularDockingScene,
  buildPdbHomologyScene,
  buildProteinFoldingScene,
  buildRasmolChimeraScene,
} from "@/components/lab3d/sceneBuildersB";

interface BioLab3DCanvasProps {
  sceneType: LabSceneType;
  labCode: string;
  equipmentLabel: string;
  inspectHint: string;
  stage: number;
  mode: string;
  params: Record<string, number>;
  activeStepLabel: string;
  stepId: string;
  stepIndex: number;
  totalSteps: number;
  stepTitle: string;
  stepVisualCue: string;
  stepResultMessage: string;
  nextStepActionLabel?: string;
  onNextStep?: () => void;
  heightClassName?: string;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2");
    if (!gl) return true;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return isSoft;
  } catch {
    return true;
  }
}

function createSceneForType(sceneType: LabSceneType): LabSceneInstance {
  switch (sceneType) {
    case "insdc-hub":
      return buildInsdcDatabaseScene();
    case "blast-alignment":
      return buildBlastAlignmentScene();
    case "orf-helix":
      return buildOrfScannerScene();
    case "orf-finder-map":
      return buildOrfFinderMapScene();
    case "msa-phylogeny":
      return buildMsaPhylogenyScene();
    case "macromolecule-3d":
      return buildMacromolecule3DScene();
    case "pdb-homology":
      return buildPdbHomologyScene();
    case "protein-folding":
      return buildProteinFoldingScene();
    case "rasmol-chimera":
      return buildRasmolChimeraScene();
    case "molecular-docking":
      return buildMolecularDockingScene();
  }
}

export function BioLab3DCanvas({
  sceneType,
  labCode,
  equipmentLabel,
  inspectHint,
  stage,
  mode,
  params,
  activeStepLabel,
  stepId,
  stepIndex,
  totalSteps,
  stepTitle,
  stepVisualCue,
  stepResultMessage,
  nextStepActionLabel,
  onNextStep,
  heightClassName = "h-[460px] sm:h-[530px] lg:h-[570px]",
}: BioLab3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [dockOpen, setDockOpen] = useState(true);
  const [zenMode, setZenMode] = useState(false);
  const [inspected, setInspected] = useState<InspectInfo | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [resetTick, setResetTick] = useState(0);

  // Mutable runtime ref so UI slider/step/label updates animate smoothly without rebuilding WebGL
  const stateRef = useRef<SimRuntimeState>({
    stage,
    stepNumber: stepIndex + 1,
    mode,
    params,
    exploded,
    showLabels: showLabels && !zenMode,
  });
  stateRef.current = {
    stage,
    stepNumber: stepIndex + 1,
    mode,
    params,
    exploded,
    showLabels: showLabels && !zenMode,
  };

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef<[number, number, number]>([0, 2.5, 9.5]);
  const defaultCamTargetRef = useRef<[number, number, number]>([0, 0, 0]);

  useEffect(() => {
    setInspected(null);
    setExploded(false);
  }, [sceneType]);

  useEffect(() => {
    if (resetTick === 0) return;
    if (cameraRef.current && controlsRef.current) {
      const [px, py, pz] = defaultCamPosRef.current;
      const [tx, ty, tz] = defaultCamTargetRef.current;
      cameraRef.current.position.set(px, py, pz);
      controlsRef.current.target.set(tx, ty, tz);
      controlsRef.current.update();
    }
  }, [resetTick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setWebglError(null);
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      setWebglError(
        "Brauzerda WebGL 3D grafikasi yoqilmagan yoki cheklangan. Iltimos, apparat tezlashtirishni tekshiring.",
      );
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.outline = "none";
    container.innerHTML = "";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b14);
    scene.fog = new THREE.FogExp2(0x070b14, 0.02);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.74;

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.88);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.4);
    keyLight.position.set(6, 9, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.2);
    rimLight.position.set(-7, 4, -6);
    scene.add(rimLight);

    const opticalStage = createOpticalLabStage(isSoftwareGl);
    scene.add(opticalStage);

    const labInstance = createSceneForType(sceneType);
    scene.add(labInstance.root);

    defaultCamPosRef.current = labInstance.cameraPosition;
    defaultCamTargetRef.current = labInstance.cameraTarget;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(...labInstance.cameraPosition);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.2;
    controls.maxDistance = 21;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(...labInstance.cameraTarget);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.8;
    controls.update();
    controlsRef.current = controls;

    // Click-to-inspect raycaster (distinguishes tap/click vs orbit drag)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(labInstance.root.children, true);
      for (const hit of hits) {
        if (hit.object.userData?.isLabLabel) continue;
        const info = findInspectInfo(hit.object);
        if (info) {
          setInspected(info);
          return;
        }
      }
      setInspected(null);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglError("3D WebGL konteksti vaqtincha uzildi. Qayta tiklanmoqda...");
    };
    const onContextRestored = () => {
      contextLost = false;
      setWebglError(null);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 280);
        const h = Math.max(Math.floor(entry.contentRect.height), 260);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    const glCtx = renderer.getContext() as WebGL2RenderingContext;
    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(fn: () => void) {
      if (disposed) return;
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(fn);
        return;
      }
      if (typeof glCtx.fenceSync === "function") {
        const sync = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        glCtx.flush();
        const poll = () => {
          if (disposed) {
            if (sync) glCtx.deleteSync(sync);
            return;
          }
          if (!sync) {
            timerId = window.setTimeout(fn, 80);
            return;
          }
          const status = glCtx.clientWaitSync(sync, 0, 0);
          if (status === glCtx.ALREADY_SIGNALED || status === glCtx.CONDITION_SATISFIED) {
            glCtx.deleteSync(sync);
            timerId = window.setTimeout(fn, 80);
          } else {
            timerId = window.setTimeout(poll, 35);
          }
        };
        timerId = window.setTimeout(poll, 35);
      } else {
        timerId = window.setTimeout(fn, 90);
      }
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!contextLost && document.visibilityState !== "hidden") {
        elapsed += dt;
        controls.autoRotate = autoRotateRef.current;
        controls.update();
        labInstance.update(elapsed, dt, stateRef.current);
        renderer.render(scene, camera);
      }

      afterDraw(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      controls.dispose();
      disposeObject3D(labInstance.root);
      disposeObject3D(opticalStage);
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
      controlsRef.current = null;
      cameraRef.current = null;
    };
  }, [sceneType]);

  const isFinalStep = stepIndex >= totalSteps - 1;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#070B14] shadow-card ${heightClassName}`}
    >
      {/* Dedicated empty mount div for Three.js canvas */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={`${labCode} 3D laboratoriya simulyatori`}
      />

      {/* One-shot CSS perimeter reaction flash whenever user transitions to a new reaction step */}
      <div
        key={`flash-${stepId}`}
        aria-hidden="true"
        className="lab-stage-flash pointer-events-none absolute inset-0 z-10 rounded-2xl"
      />

      {webglError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#070B14]/95 p-6 text-center">
          <p className="max-w-md text-sm font-semibold text-slate-200">{webglError}</p>
        </div>
      )}

      {/* Top-Left Compact Lab & Active Step Readout (Solid dark surface — zero backdrop-blur) */}
      {!zenMode && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[68%] rounded-xl border border-slate-700/80 bg-slate-950/92 px-3.5 py-2 text-slate-100">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-sky-400 uppercase">
            <span className="font-mono">{labCode}</span>
            <span className="text-slate-600">•</span>
            <span className="truncate">{equipmentLabel}</span>
          </div>
          <p className="mt-0.5 truncate text-xs font-medium text-slate-200">{activeStepLabel}</p>
        </div>
      )}

      {/* Top-Right Zen Toggle */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setZenMode((v) => !v)}
          title={zenMode ? "Boshqaruvni ko‘rsatish" : "Toza 3D ko‘rinish (Zen)"}
          className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/92 px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-500/60 hover:text-white"
        >
          {zenMode ? (
            <Eye className="h-3.5 w-3.5 text-sky-400" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 text-slate-400" />
          )}
          <span className="hidden sm:inline">{zenMode ? "Panelni ochish" : "Toza ko‘rinish"}</span>
        </button>
      </div>

      {/* Live Visual + Textual Step Guidance Card (Re-animates cleanly on every step transition, zero backdrop-blur) */}
      {showGuide && !zenMode && !inspected && (
        <div
          key={`guide-${stepId}`}
          className="lab-guide-enter absolute bottom-16 left-3 z-10 w-[min(360px,calc(100%-1.5rem))] rounded-xl border border-sky-500/45 bg-slate-950/94 p-3.5 text-slate-100 shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 font-mono text-xs font-extrabold text-sky-300">
                {stepIndex + 1}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wide text-sky-400 uppercase">
                  Vizual va matnli ko‘rsatma • {stepIndex + 1}/{totalSteps}
                </p>
                <h4 className="truncate text-xs font-extrabold text-white">{stepTitle}</h4>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="Ko‘rsatmani yashirish"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Multi-step mini visual progress bar */}
          <div className="mt-2.5 flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  idx < stepIndex
                    ? "bg-emerald-400"
                    : idx === stepIndex
                      ? "bg-sky-400"
                      : "bg-slate-700"
                }`}
              />
            ))}
          </div>

          <div className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed">
            <p className="text-slate-200">
              <span className="font-bold text-sky-300">3D da kuzating: </span>
              {stepVisualCue}
            </p>
            <p className="text-slate-300">
              <span className="font-bold text-emerald-300">Natija: </span>
              {stepResultMessage}
            </p>
          </div>

          {onNextStep && (
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800 pt-2.5">
              {isFinalStep ? (
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="lab-check-pop h-4 w-4 shrink-0" />
                  <span>Barcha {totalSteps} bosqich bajarildi!</span>
                </div>
              ) : (
                <span className="truncate text-[11px] text-slate-400">
                  Keyingi: <strong className="text-slate-200">{nextStepActionLabel}</strong>
                </span>
              )}

              <button
                type="button"
                onClick={onNextStep}
                className="flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg bg-sky-500 px-2.5 text-[11px] font-bold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <span>{isFinalStep ? "Qayta boshlash" : "Keyingi"}</span>
                <ArrowRight className="lab-arrow-nudge h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Click-to-Inspect Floating Explanation Card */}
      {inspected && !zenMode && (
        <div className="lab-guide-enter absolute right-3 bottom-16 z-20 w-[min(330px,calc(100%-1.5rem))] rounded-xl border border-sky-500/60 bg-slate-950/95 p-3.5 text-slate-100 shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold tracking-wide text-sky-400 uppercase">
                {inspected.category}
              </p>
              <h4 className="mt-0.5 text-sm font-bold text-white">{inspected.title}</h4>
            </div>
            <button
              type="button"
              onClick={() => setInspected(null)}
              aria-label="Inspektorni yopish"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{inspected.detail}</p>
        </div>
      )}

      {/* Bottom Collapsible 3D Viewport Utility Dock */}
      {!zenMode && (
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="pointer-events-auto hidden items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/92 px-3 py-2 text-[11px] text-slate-300 md:flex">
            <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className="max-w-[300px] truncate">{inspectHint}</span>
          </div>

          <div className="pointer-events-auto ml-auto flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-950/92 p-1">
            {dockOpen && (
              <>
                <button
                  type="button"
                  onClick={() => setShowGuide((v) => !v)}
                  className={`flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    showGuide
                      ? "bg-amber-500/20 text-amber-300"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ko‘rsatma</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    showLabels
                      ? "bg-violet-500/20 text-violet-300"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Yorliqlar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className={`flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    autoRotate
                      ? "bg-sky-500/20 text-sky-300"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Aylanish</span>
                </button>

                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className={`flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    exploded
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ajratish</span>
                </button>

                <button
                  type="button"
                  onClick={() => setResetTick((t) => t + 1)}
                  className="flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Kamera</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              aria-label={dockOpen ? "Asboblar panelini yig‘ish" : "Asboblar panelini yoyish"}
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              {dockOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
