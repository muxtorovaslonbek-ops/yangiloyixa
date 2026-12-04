import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Columns2,
  Compass,
  Eye,
  FileText,
  Loader2,
  Microscope,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  StepBack,
  StepForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { InteraktivLabLogo } from "@/components/InteraktivLabLogo";
import { PdfSlideViewer } from "@/components/PdfSlideViewer";
import { BioLab3DCanvas } from "@/components/lab3d/BioLab3DCanvas";
import {
  getDefaultParamsForLab,
  RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS,
} from "@/data/bioinformatikaLabSimulations";
import { fetchStepAudioUrl, getCachedStepAudioUrl, prefetchStepAudio } from "@/lib/labNarration";

interface InteraktivLaboratoriyaSectionProps {
  onBack: () => void;
}

type WorkspaceView = "simulator" | "split" | "pdf";

export function InteraktivLaboratoriyaSection({ onBack }: InteraktivLaboratoriyaSectionProps) {
  const [activeLabIndex, setActiveLabIndex] = useState(0);
  const [viewMode, setViewMode] = useState<WorkspaceView>("simulator");
  const [stepIndex, setStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "speaking" | "error">("idle");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [narrationTick, setNarrationTick] = useState(0);
  const [completedLabs, setCompletedLabs] = useState<Record<string, boolean>>({});
  const [mobileStepsOpen, setMobileStepsOpen] = useState(false);

  const activeEntry = RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS[activeLabIndex];
  const { topic, config } = activeEntry;

  const [selectedMode, setSelectedMode] = useState<string>(config.defaultMode);
  const [params, setParams] = useState<Record<string, number>>(() =>
    getDefaultParamsForLab(config),
  );
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);
  const activeStepBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeLabCardRef = useRef<HTMLButtonElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const playbackTokenRef = useRef(0);
  const isAutoPlayingRef = useRef(isAutoPlaying);
  isAutoPlayingRef.current = isAutoPlaying;

  const stopVoiceNarration = useCallback(() => {
    playbackTokenRef.current += 1;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }

    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    setVoiceState("idle");
    setVoiceError(null);
  }, []);

  useEffect(() => {
    return () => {
      stopVoiceNarration();
    };
  }, [stopVoiceNarration]);

  useEffect(() => {
    stopVoiceNarration();
    setSelectedMode(config.defaultMode);
    setParams(getDefaultParamsForLab(config));
    setStepIndex(0);
    setIsAutoPlaying(false);
    setNarrationTick(0);
  }, [config, stopVoiceNarration]);

  useEffect(() => {
    const container = timelineContainerRef.current;
    const activeBtn = activeStepBtnRef.current;
    if (!container || !activeBtn) return;
    const targetTop = activeBtn.offsetTop - container.clientHeight / 2 + activeBtn.clientHeight / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  }, [stepIndex, activeLabIndex, mobileStepsOpen]);

  useEffect(() => {
    activeLabCardRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [activeLabIndex]);

  useEffect(() => {
    if (stepIndex === config.steps.length - 1) {
      setCompletedLabs((prev) => (prev[config.labId] ? prev : { ...prev, [config.labId]: true }));
    }
  }, [stepIndex, config.labId, config.steps.length]);

  // Muted fallback for Auto mode: when voice is muted, advance smoothly every 3.2s.
  // When voice is ON, Auto mode waits for audio.onended + 1s pause (handled below).
  useEffect(() => {
    if (!isAutoPlaying || isVoiceEnabled) return;
    if (stepIndex >= config.steps.length - 1) {
      setIsAutoPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        if (prev >= config.steps.length - 1) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, isVoiceEnabled, stepIndex, config.steps.length]);

  // Gemini TTS Uzbek voice narration + audio-synchronized Auto-play (onended -> 1s pause -> next step)
  useEffect(() => {
    if (narrationTick === 0 || !isVoiceEnabled) return;

    const step = config.steps[stepIndex];
    if (!step) return;

    stopVoiceNarration();
    const token = playbackTokenRef.current;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const cacheKey = `${config.labId}:${step.id}`;
    const hasCached = Boolean(getCachedStepAudioUrl(cacheKey));

    if (!hasCached) {
      setVoiceState("loading");
    }
    setVoiceError(null);

    let cancelled = false;

    void (async () => {
      try {
        const audioUrl = await fetchStepAudioUrl(config.labId, step.id, controller.signal);
        if (cancelled || token !== playbackTokenRef.current) return;

        const audio = new Audio(audioUrl);
        audio.preload = "auto";
        audioRef.current = audio;

        audio.onended = () => {
          if (cancelled || token !== playbackTokenRef.current) return;
          audioRef.current = null;
          setVoiceState("idle");

          if (isAutoPlayingRef.current) {
            if (stepIndex < config.steps.length - 1) {
              autoAdvanceTimerRef.current = window.setTimeout(() => {
                autoAdvanceTimerRef.current = null;
                if (token !== playbackTokenRef.current || !isAutoPlayingRef.current) return;
                setStepIndex((prev) => Math.min(config.steps.length - 1, prev + 1));
                setNarrationTick((t) => t + 1);
              }, 1000);
            } else {
              setIsAutoPlaying(false);
            }
          }
        };

        audio.onerror = () => {
          if (cancelled || token !== playbackTokenRef.current) return;
          audioRef.current = null;
          setVoiceState("error");
          setVoiceError("Ovozli faylni ijro etishda xatolik yuz berdi.");
          setIsAutoPlaying(false);
        };

        setVoiceState("speaking");
        await audio.play();

        // Warm-cache the next step quietly while current step is speaking
        const upcomingStep = config.steps[stepIndex + 1];
        if (upcomingStep) {
          prefetchStepAudio(config.labId, upcomingStep.id);
        }
      } catch (err: unknown) {
        if (cancelled || token !== playbackTokenRef.current) return;
        if (err instanceof DOMException && err.name === "AbortError") {
          setVoiceState("idle");
          return;
        }

        if (err instanceof DOMException && err.name === "NotAllowedError") {
          setVoiceState("idle");
          setVoiceError("Ovozni boshlash uchun bosqichni yoki «Ovoz» tugmasini bosing.");
          setIsAutoPlaying(false);
          return;
        }

        const msg =
          err instanceof Error ? err.message : "Ovozli tushuntirishni yuklashda xatolik yuz berdi.";
        setVoiceState("error");
        setVoiceError(msg);
        setIsAutoPlaying(false);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [narrationTick, isVoiceEnabled, config.labId, config.steps, stepIndex, stopVoiceNarration]);

  const currentStep = config.steps[stepIndex] ?? config.steps[0];
  const nextStep = stepIndex < config.steps.length - 1 ? config.steps[stepIndex + 1] : null;
  const nextLabEntry =
    activeLabIndex < RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS.length - 1
      ? RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS[activeLabIndex + 1]
      : null;
  const isFinalStep = stepIndex === config.steps.length - 1;
  const progressPercent = Math.round(((stepIndex + 1) / config.steps.length) * 100);

  const metrics = useMemo(
    () => config.computeMetrics(currentStep.visualStage, params, selectedMode),
    [config, currentStep.visualStage, params, selectedMode],
  );

  const completedCount = Object.keys(completedLabs).length;

  const handleSelectStep = (idx: number) => {
    stopVoiceNarration();
    setIsAutoPlaying(false);
    setStepIndex(idx);
    setNarrationTick((t) => t + 1);
  };

  const handlePrevStep = () => {
    if (stepIndex === 0) return;
    stopVoiceNarration();
    setIsAutoPlaying(false);
    setStepIndex((prev) => (prev > 0 ? prev - 1 : 0));
    setNarrationTick((t) => t + 1);
  };

  const handleNextStep = () => {
    stopVoiceNarration();
    setIsAutoPlaying(false);
    setStepIndex((prev) => (prev < config.steps.length - 1 ? prev + 1 : 0));
    setNarrationTick((t) => t + 1);
  };

  const handleToggleAutoPlay = () => {
    if (isAutoPlaying) {
      stopVoiceNarration();
      setIsAutoPlaying(false);
      return;
    }
    stopVoiceNarration();
    if (stepIndex >= config.steps.length - 1) {
      setStepIndex(0);
    }
    setIsAutoPlaying(true);
    setNarrationTick((t) => t + 1);
  };

  const handleToggleVoice = () => {
    if (isVoiceEnabled) {
      stopVoiceNarration();
      setIsVoiceEnabled(false);
    } else {
      setVoiceError(null);
      setIsVoiceEnabled(true);
      setNarrationTick((t) => t + 1);
    }
  };

  const handleResetReaction = () => {
    stopVoiceNarration();
    setIsAutoPlaying(false);
    setStepIndex(0);
    setNarrationTick(0);
    setSelectedMode(config.defaultMode);
    setParams(getDefaultParamsForLab(config));
  };

  const handleParamChange = (key: string, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 px-3 pb-16 sm:px-6 md:space-y-6 md:px-8">
      {/* Top Navigation & View Switcher Bar */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold whitespace-nowrap text-foreground shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:bg-muted sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-primary" />
            <span>Bosh sahifaga qaytish</span>
          </button>

          <div className="flex items-center gap-3 sm:border-l sm:border-border sm:pl-3.5">
            <div className="lab-logo-float flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-slate-950/90 p-1.5 shadow-xs">
              <InteraktivLabLogo className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-extrabold tracking-tight text-balance text-foreground sm:text-xl">
                Interaktiv laboratoriya — 3D Simulyator
              </h1>
              <p className="text-xs text-muted-foreground">
                Bioinformatika · 10 ta 3D laboratoriya (har biri {config.steps.length} bosqichli) ·{" "}
                <span className="font-mono font-semibold tabular-nums text-foreground">
                  {completedCount}/10
                </span>{" "}
                yakunlandi
              </p>
            </div>
          </div>
        </div>

        {/* Segmented Workspace Mode Switcher */}
        <div
          role="tablist"
          aria-label="Ish maydoni ko‘rinishi"
          className="grid w-full grid-cols-3 rounded-xl border border-border bg-card p-1 shadow-xs sm:inline-flex sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "simulator"}
            onClick={() => setViewMode("simulator")}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold whitespace-nowrap transition-all duration-200 sm:px-3.5 sm:text-sm ${
              viewMode === "simulator"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Box className="h-4 w-4 shrink-0" />
            <span className="truncate">3D Simulyator</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "split"}
            onClick={() => setViewMode("split")}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold whitespace-nowrap transition-all duration-200 sm:px-3.5 sm:text-sm ${
              viewMode === "split"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Columns2 className="h-4 w-4 shrink-0" />
            <span className="truncate">3D + PDF</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "pdf"}
            onClick={() => setViewMode("pdf")}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold whitespace-nowrap transition-all duration-200 sm:px-3.5 sm:text-sm ${
              viewMode === "pdf"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <FileText className="h-4 w-4 shrink-0" />
            <span className="truncate">Laboratoriya PDF</span>
          </button>
        </div>
      </div>

      {/* 10 Bioinformatika Laboratory Selector Strip: swipeable rail on phones, 5x2 grid on tablet/desktop */}
      <section aria-label="Bioinformatika 10 ta laboratoriya tanlovi" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
            Bioinformatika laboratoriyalari (L01 – L10)
          </h2>
          <span className="text-xs font-medium text-muted-foreground">
            Faol tajriba: <strong className="text-foreground">{config.code}</strong> —{" "}
            {config.shortTitle}
          </span>
        </div>

        <div className="menu-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
          {RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS.map((item, idx) => {
            const isActive = idx === activeLabIndex;
            const isDone = Boolean(completedLabs[item.config.labId]);
            return (
              <button
                key={item.config.labId}
                ref={isActive ? activeLabCardRef : null}
                type="button"
                onClick={() => setActiveLabIndex(idx)}
                className={`group flex min-h-[58px] min-w-[152px] shrink-0 snap-start flex-col justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 sm:min-w-0 ${
                  isActive
                    ? "border-primary bg-primary/10 text-foreground shadow-xs"
                    : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/60"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`font-mono text-xs font-extrabold tabular-nums ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {item.config.code}
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className="lab-check-pop h-3.5 w-3.5 shrink-0 text-emerald-500"
                      aria-label="Reaksiya bajarilgan"
                    />
                  )}
                </div>
                <span className="mt-1 line-clamp-1 text-xs font-semibold leading-tight">
                  {item.config.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Laboratory Context Header */}
      <div
        key={`header-${config.labId}`}
        className="lab-step-reveal rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-primary">
              <span className="font-mono">{config.code}</span>
              <span className="text-muted-foreground" aria-hidden="true">
                /
              </span>
              <span>{topic.topicLabel}</span>
            </div>
            <h2 className="text-base font-extrabold tracking-tight text-balance text-foreground sm:text-xl">
              {config.reactionTitle}
            </h2>
            <p className="max-w-4xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {config.reactionSummary}
            </p>
          </div>

          {viewMode === "simulator" && topic.pdfUrl && (
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className="flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold whitespace-nowrap text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-muted sm:w-auto sm:text-sm"
            >
              <BookOpen className="h-4 w-4 text-primary" />
              <span>PDF qo‘llanmani yonma-yon ochish</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Workbench: thumb-first order on phones/tablets, balanced 2-column split on desktop */}
      {viewMode !== "pdf" && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 xl:items-start xl:gap-6">
          {/* Desktop Left Stack (display: contents below xl so mobile reorders children seamlessly) */}
          <div className="contents xl:col-span-7 xl:flex xl:flex-col xl:gap-5 2xl:col-span-8">
            {/* 1. Primary 3D Stage (Always first on both mobile and desktop) */}
            <div className="order-1">
              <BioLab3DCanvas
                sceneType={config.sceneType}
                labCode={config.code}
                equipmentLabel={config.equipmentLabel}
                inspectHint={config.inspectHint}
                stage={currentStep.visualStage}
                mode={selectedMode}
                params={params}
                activeStepLabel={`${currentStep.index}/${config.steps.length}-bosqich: ${currentStep.title}`}
                stepId={currentStep.id}
                stepIndex={stepIndex}
                totalSteps={config.steps.length}
                stepTitle={currentStep.title}
                stepVisualCue={currentStep.visualCue}
                stepResultMessage={currentStep.resultMessage}
                nextStepActionLabel={nextStep?.actionLabel}
                onPrevStep={handlePrevStep}
                onNextStep={handleNextStep}
                isAutoPlaying={isAutoPlaying}
                onToggleAutoPlay={handleToggleAutoPlay}
                isVoiceEnabled={isVoiceEnabled}
                voiceState={voiceState}
                onToggleVoice={handleToggleVoice}
              />
            </div>

            {/* 3 on Mobile / 2 on Desktop: Live Metrics + 3D Color Legend */}
            <div className="order-3 space-y-4">
              {/* 4 Live Scientific Metrics Readout Row */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border bg-card px-3.5 py-3 shadow-xs transition-colors duration-200 hover:border-primary/40"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="truncate text-[11px] font-semibold text-muted-foreground">
                        {m.label}
                      </p>
                      {m.status === "optimal" && (
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          Normal
                        </span>
                      )}
                      {m.status === "warning" && (
                        <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                          Diqqat
                        </span>
                      )}
                    </div>
                    <div
                      key={`${currentStep.id}-${m.label}-${m.value}`}
                      className="lab-metric-tick mt-1 flex items-baseline gap-1.5"
                    >
                      <span
                        className={`font-mono text-lg font-extrabold tabular-nums ${
                          m.status === "optimal"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : m.status === "warning"
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-foreground"
                        }`}
                      >
                        {m.value}
                      </span>
                      {m.unit && (
                        <span className="font-mono text-xs font-medium text-muted-foreground">
                          {m.unit}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* 3D Color-Coded Legend Bar */}
              <div className="rounded-2xl border border-border bg-card px-4 py-3.5 shadow-xs">
                <p className="mb-2.5 text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                  3D sahna ranglari va qismlari izohi
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {config.legend.map((item) => (
                    <div key={item.label} className="flex items-start gap-2">
                      <span
                        className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-foreground">{item.label}</p>
                        <p className="text-[11px] leading-snug text-muted-foreground">
                          {item.meaning}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5 on Mobile / 3 on Desktop: Deep Step-by-Step Scientific Mechanism */}
            <div
              key={`analysis-${currentStep.id}`}
              className="lab-step-reveal order-5 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Microscope className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wide text-primary uppercase">
                      Chuqur ilmiy tahlil · {currentStep.index}-bosqich / {config.steps.length}
                    </p>
                    <h3 className="text-sm font-extrabold text-foreground sm:text-base">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                  {currentStep.reagentOrTool}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {/* Mechanism */}
                <div className="space-y-1.5 rounded-xl border border-border bg-background/60 p-3.5">
                  <p className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                    Biologik / algoritmik mexanizm
                  </p>
                  <p className="text-xs leading-relaxed text-foreground sm:text-sm">
                    {currentStep.mechanism}
                  </p>
                </div>

                {/* 3D Visual Cue */}
                <div className="space-y-1.5 rounded-xl border border-sky-500/35 bg-sky-500/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-sky-600 dark:text-sky-400 uppercase">
                    <Eye className="h-3.5 w-3.5" />
                    <span>3D sahnada nimaga qarang?</span>
                  </div>
                  <p className="text-xs leading-relaxed text-foreground sm:text-sm">
                    {currentStep.visualCue}
                  </p>
                </div>
              </div>

              {/* Formula / Command / Rule + Live Observation */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <div className="flex-1 rounded-xl border border-border bg-muted/40 px-3.5 py-3">
                  <p className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">
                    Asosiy formula / buyruq / mezon
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-foreground sm:text-sm">
                    {currentStep.formulaOrRule}
                  </p>
                </div>

                <div className="flex-1 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3.5 py-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-emerald-600 dark:text-emerald-400 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Kuzatuv natijasi</span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-foreground">
                    {currentStep.resultMessage}
                  </p>
                </div>
              </div>

              {/* Guided Next-Action Callout Bar */}
              {!isFinalStep && nextStep ? (
                <div className="flex flex-col gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-extrabold text-foreground">
                        Keyingi harakat ({nextStep.index}-bosqich): {nextStep.title}
                      </p>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {nextStep.description} Parametr slayderlarini surib jonli o‘zgarishni ham
                        tekshirishingiz mumkin.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-bold whitespace-nowrap text-primary-foreground shadow-xs transition-opacity hover:opacity-95 sm:w-auto"
                  >
                    <span>{nextStep.actionLabel}</span>
                    <ArrowRight className="lab-arrow-nudge h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <Award className="lab-check-pop mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        {config.code} tajribasining barcha {config.steps.length} bosqichi
                        yakunlandi!
                      </p>
                      <p className="text-xs leading-relaxed text-foreground">{config.conclusion}</p>
                    </div>
                  </div>
                  {nextLabEntry && (
                    <button
                      type="button"
                      onClick={() => setActiveLabIndex((idx) => idx + 1)}
                      className="flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-bold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-emerald-500 sm:w-auto"
                    >
                      <span>Keyingi laboratoriya ({nextLabEntry.config.code})</span>
                      <ArrowRight className="lab-arrow-nudge h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Right Stack (display: contents below xl so mobile places controls right under 3D!) */}
          <div className="contents xl:col-span-5 xl:flex xl:flex-col xl:gap-5 2xl:col-span-4">
            {/* 2 on Mobile / Top Right on Desktop: 10-Step Interactive Reaction Deck */}
            <div className="order-2 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-foreground">
                    {config.steps.length} bosqichli reaksiya boshqaruvi
                  </h3>
                  <span className="font-mono text-xs font-bold tabular-nums text-primary">
                    {currentStep.index} / {config.steps.length} ({progressPercent}%)
                  </span>
                </div>

                {/* Interactive Visual 10-Node Flow Rail */}
                <div className="relative flex items-center justify-between gap-1 px-0.5 py-1">
                  <div className="absolute right-3.5 left-3.5 top-1/2 h-0.5 -translate-y-1/2 bg-muted" />
                  <div
                    className="absolute left-3.5 top-1/2 h-0.5 -translate-y-1/2 bg-emerald-500 transition-all duration-300"
                    style={{
                      width: `calc((100% - 1.75rem) * ${stepIndex / Math.max(1, config.steps.length - 1)})`,
                    }}
                  />
                  {config.steps.map((s, idx) => {
                    const isCurrent = idx === stepIndex;
                    const isPast = idx < stepIndex;
                    return (
                      <button
                        key={`rail-${s.id}`}
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        title={`${s.index}-bosqich: ${s.title}`}
                        aria-label={`${s.index}-bosqichga o‘tish: ${s.title}`}
                        className={`relative z-10 flex h-8 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-extrabold tabular-nums transition-all duration-200 sm:h-7 sm:w-7 sm:text-[11px] ${
                          isCurrent
                            ? "scale-110 border-primary bg-primary text-primary-foreground shadow-xs"
                            : isPast
                              ? "border-emerald-500 bg-emerald-500 text-white hover:scale-105"
                              : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                        }`}
                      >
                        {isCurrent && (
                          <span
                            key={`burst-${s.id}`}
                            aria-hidden="true"
                            className="lab-reaction-burst pointer-events-none absolute inset-0 rounded-full"
                          />
                        )}
                        {isPast ? (
                          <CheckCircle2 className="lab-check-pop h-3.5 w-3.5" />
                        ) : (
                          <span>{s.index}</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Smooth animated scan progress bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="lab-scan-bar h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Thumb-Friendly Playback Action Buttons */}
              <div className="space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="lab-scan-bar flex min-h-[44px] w-full flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold whitespace-nowrap text-primary-foreground shadow-xs transition-opacity hover:opacity-95 sm:order-2 sm:w-auto sm:text-sm"
                  >
                    <StepForward className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {nextStep
                        ? `${nextStep.index}-bosqich: ${nextStep.actionLabel}`
                        : "Reaksiyani boshidan boshlash"}
                    </span>
                  </button>

                  <div className="grid grid-cols-4 gap-2 sm:contents">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={stepIndex === 0}
                      title="Oldingi bosqich"
                      aria-label="Oldingi bosqich"
                      className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-border bg-background px-2.5 text-xs font-bold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 sm:order-1 sm:min-w-[44px]"
                    >
                      <StepBack className="h-4 w-4 shrink-0" />
                      <span className="sm:hidden">Oldingi</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleAutoPlay}
                      className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold whitespace-nowrap transition-colors sm:order-3 sm:px-3 ${
                        isAutoPlaying
                          ? "border-amber-500/60 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "border-border bg-background text-foreground hover:bg-muted"
                      }`}
                    >
                      {isAutoPlaying ? (
                        <Pause className="h-4 w-4 shrink-0" />
                      ) : (
                        <Play className="h-4 w-4 shrink-0" />
                      )}
                      <span>{isAutoPlaying ? "Pauza" : "Avto"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleVoice}
                      aria-pressed={isVoiceEnabled}
                      title={
                        isVoiceEnabled
                          ? "Ovozli tushuntirishni o‘chirish (Mute)"
                          : "Ovozli tushuntirishni yoqish"
                      }
                      className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold whitespace-nowrap transition-colors sm:order-4 sm:px-3 ${
                        isVoiceEnabled
                          ? voiceState === "speaking"
                            ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            : "border-sky-500/50 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {isVoiceEnabled && voiceState === "loading" ? (
                        <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                      ) : isVoiceEnabled ? (
                        <Volume2 className="h-4 w-4 shrink-0" />
                      ) : (
                        <VolumeX className="h-4 w-4 shrink-0" />
                      )}
                      <span>{isVoiceEnabled ? "Ovoz" : "Ovozsiz"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetReaction}
                      title="Barcha parametrlarni tiklash"
                      aria-label="Barcha parametrlarni tiklash"
                      className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-border bg-background px-2.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:order-5 sm:min-w-[44px]"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" />
                      <span className="sm:hidden">Tiklash</span>
                    </button>
                  </div>
                </div>
              </div>

              {(voiceState === "loading" || voiceState === "speaking" || voiceError) && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-medium ${
                    voiceError
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                      : voiceState === "speaking"
                        ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                  }`}
                >
                  {voiceError ? (
                    <VolumeX className="h-3.5 w-3.5 shrink-0" />
                  ) : voiceState === "loading" ? (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="min-w-0 flex-1">
                    {voiceError
                      ? voiceError
                      : voiceState === "loading"
                        ? `${currentStep.index}-bosqich uchun o‘zbekcha ovozli tushuntirish tayyorlanmoqda...`
                        : `${currentStep.index}-bosqich o‘zbek tilida o‘qilmoqda${
                            isAutoPlaying ? " (tugagach 1 s dan so‘ng keyingi bosqich)" : ""
                          }`}
                  </span>
                </div>
              )}

              {/* Mobile Collapsible Toggle for 10-Step Detailed List (keeps phone viewport uncluttered) */}
              <button
                type="button"
                onClick={() => setMobileStepsOpen((v) => !v)}
                aria-expanded={mobileStepsOpen}
                className="flex min-h-[42px] w-full items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-2 text-xs font-bold text-foreground transition-colors hover:bg-muted xl:hidden"
              >
                <span className="truncate">
                  {mobileStepsOpen
                    ? "Bosqichlar ro‘yxatini yopish"
                    : `Barcha ${config.steps.length} bosqich ro‘yxatini ko‘rish (${currentStep.index}-faol)`}
                </span>
                {mobileStepsOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </button>

              {/* Interactive 10-Step Bounded Scrollable Timeline */}
              <div
                ref={timelineContainerRef}
                className={`relative max-h-[280px] space-y-2 overflow-y-auto pr-1 sm:max-h-[340px] xl:block xl:max-h-[395px] ${
                  mobileStepsOpen ? "block" : "hidden"
                }`}
              >
                {config.steps.map((s, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isPast = idx < stepIndex;
                  return (
                    <button
                      key={s.id}
                      ref={isCurrent ? activeStepBtnRef : null}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      className={`relative w-full rounded-xl border p-3 text-left transition-all duration-200 ${
                        isCurrent
                          ? "border-primary bg-primary/10 shadow-xs"
                          : isPast
                            ? "border-emerald-500/35 bg-emerald-500/5 hover:translate-x-0.5 hover:border-emerald-500/60"
                            : "border-border bg-background/60 hover:translate-x-0.5 hover:border-primary/40 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold tabular-nums transition-transform duration-200 ${
                            isCurrent
                              ? "scale-105 bg-primary text-primary-foreground"
                              : isPast
                                ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {s.index}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-foreground sm:text-[13px]">
                              {s.title}
                            </span>
                            {isPast && (
                              <CheckCircle2 className="lab-check-pop h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                            {s.description}
                          </p>
                          {isCurrent && (
                            <p className="lab-step-reveal mt-1.5 rounded-lg bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-700 dark:text-sky-300">
                              <strong className="font-bold">Ko‘rsatma: </strong>
                              {s.visualCue}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 on Mobile / Bottom Right on Desktop: Mode / Reagent Selector + Calibrated Sliders */}
            <div className="order-4 space-y-5 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
                  <span>{config.modesLabel}</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 xl:grid-cols-1">
                  {config.modes.map((m) => {
                    const active = selectedMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMode(m.id)}
                        className={`flex min-h-[44px] flex-col justify-center rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                          active
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background/60 text-foreground hover:border-primary/40 hover:bg-muted/50"
                        }`}
                      >
                        <span className="text-xs font-bold">{m.label}</span>
                        <span className="text-[11px] text-muted-foreground">{m.shortDesc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <h4 className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
                  Reaksiya parametrlari (Jonli 3D ta’sir)
                </h4>

                {config.params.map((p) => {
                  const val = params[p.key] ?? p.defaultValue;
                  return (
                    <div key={p.key} className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`sim-param-${config.labId}-${p.key}`}
                          className="text-xs font-bold text-foreground"
                        >
                          {p.label}
                        </label>
                        <span className="font-mono text-xs font-extrabold tabular-nums text-primary">
                          {val} {p.unit}
                        </span>
                      </div>
                      <input
                        id={`sim-param-${config.labId}-${p.key}`}
                        type="range"
                        min={p.min}
                        max={p.max}
                        step={p.step}
                        value={val}
                        onChange={(e) => handleParamChange(p.key, Number(e.target.value))}
                        className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-muted accent-primary [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
                      />
                      <p className="text-[11px] leading-snug text-muted-foreground">{p.helpText}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Bioinformatika Laboratory PDF Viewer */}
      {(viewMode === "split" || viewMode === "pdf") && (
        <section
          aria-label={`${config.code} rasmiy laboratoriya PDF qo‘llanmasi`}
          className="lab-step-reveal space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5 md:p-6"
        >
          <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <FileText className="h-4 w-4 shrink-0" />
                <span>Rasmiy laboratoriya PDF hujjati · {config.code}</span>
              </div>
              <h3 className="text-base font-extrabold text-balance text-foreground sm:text-lg">
                {topic.pdfTitle || topic.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {topic.overview}
              </p>
            </div>

            {viewMode === "pdf" && (
              <button
                type="button"
                onClick={() => setViewMode("simulator")}
                className="flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold whitespace-nowrap text-primary-foreground shadow-xs transition-opacity hover:opacity-95 sm:w-auto sm:text-sm"
              >
                <Box className="h-4 w-4 shrink-0" />
                <span>3D Simulyatorga qaytish</span>
              </button>
            )}
          </div>

          {topic.pdfUrl ? (
            <PdfSlideViewer
              url={topic.pdfUrl}
              title={topic.pdfTitle || topic.title}
              compactHeight={viewMode === "split"}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              Ushbu laboratoriya uchun PDF hujjati topilmadi.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
