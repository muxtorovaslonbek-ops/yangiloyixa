import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { UZBEKISTAN_REGIONS } from "@/utils/sorovnomaService";

interface RegionSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  describedBy?: string;
  placeholder?: string;
}

export function RegionSelect({
  id,
  value,
  onChange,
  hasError = false,
  describedBy,
  placeholder = "Viloyat yoki shaharni tanlang...",
}: RegionSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !value || !listRef.current) return;
    const selectedEl = listRef.current.querySelector<HTMLElement>('[aria-selected="true"]');
    selectedEl?.scrollIntoView({ block: "nearest" });
  }, [open, value]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-listbox`}
        aria-invalid={hasError}
        aria-describedby={describedBy}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border bg-background px-4 py-2.5 text-left text-sm transition-colors outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
          hasError ? "border-destructive" : "border-border"
        } ${value ? "font-medium text-foreground" : "text-muted-foreground/80"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-listbox`}
          role="listbox"
          aria-label="O‘zbekiston hududlari ro‘yxati"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-60 touch-pan-y overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-1.5 shadow-xl"
        >
          {UZBEKISTAN_REGIONS.map((region) => {
            const isSelected = value === region;
            return (
              <li key={region} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(region);
                    setOpen(false);
                  }}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground font-bold"
                      : "text-foreground hover:bg-muted font-medium"
                  }`}
                >
                  <span className="truncate">{region}</span>
                  {isSelected && <Check className="h-4 w-4 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
