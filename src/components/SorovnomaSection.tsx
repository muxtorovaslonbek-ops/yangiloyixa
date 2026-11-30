import { useState } from "react";
import type React from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  COURSE_OPTIONS,
  UZBEKISTAN_REGIONS,
  submitSorovnoma,
  validateSorovnomaForm,
  type SorovnomaFieldErrors,
  type SorovnomaFormData,
} from "@/utils/sorovnomaService";

interface SorovnomaSectionProps {
  onBack: () => void;
}

const INITIAL_FORM_DATA: SorovnomaFormData = {
  fullName: "",
  region: "",
  university: "",
  faculty: "",
  direction: "",
  course: "",
};

export function SorovnomaSection({ onBack }: SorovnomaSectionProps) {
  const [formData, setFormData] = useState<SorovnomaFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<SorovnomaFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SorovnomaFormData | null>(null);

  const handleFieldChange = <K extends keyof SorovnomaFormData>(
    field: K,
    value: SorovnomaFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateSorovnomaForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("Iltimos, barcha majburiy maydonlarni to‘g‘ri to‘ldiring.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const trimmedData: SorovnomaFormData = {
      fullName: formData.fullName.trim(),
      region: formData.region,
      university: formData.university.trim(),
      faculty: formData.faculty.trim(),
      direction: formData.direction.trim(),
      course: formData.course,
    };

    const result = await submitSorovnoma(trimmedData);
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.message);
      return;
    }

    setSubmittedRecord(trimmedData);
    setFormData(INITIAL_FORM_DATA);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setSubmitError(null);
    setErrors({});
    setFormData(INITIAL_FORM_DATA);
  };

  const filledCount = [
    formData.fullName.trim(),
    formData.region,
    formData.university.trim(),
    formData.faculty.trim(),
    formData.direction.trim(),
    formData.course,
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-16 md:px-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[40px] items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-foreground shadow-xs transition-colors hover:bg-muted whitespace-nowrap shrink-0 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-primary" />
            <span>Bosh sahifaga qaytish</span>
          </button>

          <div className="flex items-center gap-2 border-l border-border pl-3">
            <ClipboardList className="h-5 w-5 text-primary shrink-0" />
            <h1 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Talabalar so‘rovnomasi
            </h1>
          </div>
        </div>

        <p className="text-xs font-medium text-muted-foreground tabular-nums">
          6 ta maydon · {UZBEKISTAN_REGIONS.length} ta hudud
        </p>
      </div>

      {/* Main Balanced Two-Zone Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Primary Form Canvas */}
        <section
          aria-label="Talabalar so‘rovnomasi formasi"
          className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8 lg:col-span-8"
        >
          {submittedRecord ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                    So‘rovnomangiz muvaffaqiyatli yuborildi
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Ma’lumotlaringiz{" "}
                    <span className="font-semibold text-foreground">{submittedRecord.region}</span>{" "}
                    ro‘yxatiga saqlandi va mas’ul pochtaga yuborildi.
                  </p>
                </div>
              </div>

              <dl className="grid gap-x-6 gap-y-4 border-y border-border py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Ism-familiya</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.fullName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Viloyat / hudud</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.region}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Universitet</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.university}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Fakultet</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.faculty}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">O‘quv yo‘nalishi</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.direction}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Kurs</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.course}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-all hover:opacity-95 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Yangi so‘rovnoma to‘ldirish</span>
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted whitespace-nowrap"
                >
                  <span>Bosh sahifaga o‘tish</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="space-y-1.5 border-b border-border pb-5">
                <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl [text-wrap:balance]">
                  Talaba ma’lumotlarini ro‘yxatdan o‘tkazish
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Quyidagi maydonlarni aniq to‘ldiring. Ma’lumotlar hududingiz bo‘yicha jadvalga
                  avtomatik qayd etiladi.
                </p>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/8 px-4 py-3.5 text-sm text-destructive"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <p className="leading-snug font-medium">{submitError}</p>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* 1. Ism-familiya */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="sorovnoma-fullName"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Ism-familiya <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="sorovnoma-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    placeholder="Masalan: Karimov Sardor Alisherovich"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "err-fullName" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.fullName ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="err-fullName" className="text-xs font-medium text-destructive">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Viloyat */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="sorovnoma-region"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Viloyat (hudud) <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="sorovnoma-region"
                    name="region"
                    required
                    value={formData.region}
                    onChange={(e) => handleFieldChange("region", e.target.value)}
                    aria-invalid={Boolean(errors.region)}
                    aria-describedby={errors.region ? "err-region" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.region ? "border-destructive" : "border-border"
                    }`}
                  >
                    <option value="" disabled>
                      Viloyat yoki shaharni tanlang...
                    </option>
                    {UZBEKISTAN_REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                  {errors.region && (
                    <p id="err-region" className="text-xs font-medium text-destructive">
                      {errors.region}
                    </p>
                  )}
                </div>

                {/* 3. Universitet */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="sorovnoma-university"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Universitet <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="sorovnoma-university"
                    name="university"
                    type="text"
                    required
                    value={formData.university}
                    onChange={(e) => handleFieldChange("university", e.target.value)}
                    placeholder="Masalan: Navoiy davlat universiteti"
                    aria-invalid={Boolean(errors.university)}
                    aria-describedby={errors.university ? "err-university" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.university ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.university && (
                    <p id="err-university" className="text-xs font-medium text-destructive">
                      {errors.university}
                    </p>
                  )}
                </div>

                {/* 4. Fakultet */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="sorovnoma-faculty"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Fakultet <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="sorovnoma-faculty"
                    name="faculty"
                    type="text"
                    required
                    value={formData.faculty}
                    onChange={(e) => handleFieldChange("faculty", e.target.value)}
                    placeholder="Masalan: Tabiiy fanlar va tibbiyot"
                    aria-invalid={Boolean(errors.faculty)}
                    aria-describedby={errors.faculty ? "err-faculty" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.faculty ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.faculty && (
                    <p id="err-faculty" className="text-xs font-medium text-destructive">
                      {errors.faculty}
                    </p>
                  )}
                </div>

                {/* 5. O‘quv yo‘nalishi */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="sorovnoma-direction"
                    className="block text-sm font-semibold text-foreground"
                  >
                    O‘quv yo‘nalishi <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="sorovnoma-direction"
                    name="direction"
                    type="text"
                    required
                    value={formData.direction}
                    onChange={(e) => handleFieldChange("direction", e.target.value)}
                    placeholder="Masalan: Biologiya"
                    aria-invalid={Boolean(errors.direction)}
                    aria-describedby={errors.direction ? "err-direction" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.direction ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.direction && (
                    <p id="err-direction" className="text-xs font-medium text-destructive">
                      {errors.direction}
                    </p>
                  )}
                </div>

                {/* 6. Kurs (1–4) */}
                <fieldset className="space-y-2 sm:col-span-2">
                  <legend className="text-sm font-semibold text-foreground">
                    Kurs <span className="text-destructive">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {COURSE_OPTIONS.map((courseOption) => {
                      const isSelected = formData.course === courseOption;
                      return (
                        <button
                          key={courseOption}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleFieldChange("course", courseOption)}
                          className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-bold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground shadow-sm"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {courseOption}
                        </button>
                      );
                    })}
                  </div>
                  {errors.course && (
                    <p className="text-xs font-medium text-destructive">{errors.course}</p>
                  )}
                </fieldset>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs text-muted-foreground tabular-nums">
                  To‘ldirildi: <span className="font-bold text-foreground">{filledCount} / 6</span>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Yuborilmoqda...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>So‘rovnomani yuborish</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Supporting Context Column */}
        <aside className="space-y-6 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6 lg:col-span-4">
          <div className="space-y-2">
            <h3 className="text-base font-extrabold text-foreground">Qanday ishlaydi?</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Yuborilgan so‘rovnoma ma’lumotlari avtomatik ravishda hududingiz bo‘yicha Google
              Sheets jadvaliga yoziladi va mas’ul o‘qituvchining elektron pochtasiga yuboriladi.
            </p>
          </div>

          <ol className="space-y-4 border-t border-border pt-5 text-sm">
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">01. Hududni to‘g‘ri tanlang</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                12 ta viloyat, Qoraqalpog‘iston Respublikasi va Toshkent shahri bo‘yicha alohida
                ro‘yxat yuritiladi.
              </p>
            </li>
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">02. O‘quv ma’lumotlarini kiriting</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Universitet, fakultet, ta’lim yo‘nalishi va kursingizni (1–4) to‘liq yozing.
              </p>
            </li>
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">03. Darhol qayd etiladi</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Sana va vaqt bilan birga jadvalga tushadi hamda tasdiqlash xabari ekranda ko‘rinadi.
              </p>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  );
}
