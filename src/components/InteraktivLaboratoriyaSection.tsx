import { ArrowLeft, FlaskConical } from "lucide-react";

interface InteraktivLaboratoriyaSectionProps {
  onBack: () => void;
}

export function InteraktivLaboratoriyaSection({ onBack }: InteraktivLaboratoriyaSectionProps) {
  return (
    <div className="space-y-6 px-4 pb-16 md:px-8">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex min-h-[40px] items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-foreground shadow-xs transition-colors hover:bg-muted whitespace-nowrap shrink-0 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4 text-primary" />
          <span>Bosh sahifaga qaytish</span>
        </button>

        <div className="flex items-center gap-2 border-l border-border pl-3">
          <FlaskConical className="h-5 w-5 shrink-0 text-primary" />
          <h1 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
            Interaktiv laboratoriya
          </h1>
        </div>
      </div>

      <section
        aria-label="Interaktiv laboratoriya"
        className="min-h-[55vh] rounded-3xl border border-border bg-card p-6 shadow-card md:p-8"
      />
    </div>
  );
}
