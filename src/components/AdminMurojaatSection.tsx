import { useState } from "react";
import type React from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
} from "lucide-react";
import { COURSE_OPTIONS } from "@/utils/sorovnomaService";
import {
  APPEAL_TYPES,
  submitAdminMurojaat,
  validateAdminMurojaatForm,
  type AdminMurojaatFieldErrors,
  type AdminMurojaatFormData,
} from "@/utils/adminMurojaatService";
import { RegionSelect } from "./RegionSelect";

interface AdminMurojaatSectionProps {
  onBack: () => void;
}

const INITIAL_FORM_DATA: AdminMurojaatFormData = {
  fullName: "",
  contact: "",
  region: "",
  university: "",
  faculty: "",
  course: "",
  appealType: "",
  message: "",
};

const APPEAL_PLACEHOLDERS: Record<string, string> = {
  Savol: "Savolingizni aniq va tushunarli qilib yozing...",
  Taklif: "Platformani rivojlantirish bo‘yicha taklifingizni yozing...",
  Muammo: "Duch kelgan texnik yoki o‘quv muammongizni batafsil yozing...",
};

export function AdminMurojaatSection({ onBack }: AdminMurojaatSectionProps) {
  const [formData, setFormData] = useState<AdminMurojaatFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<AdminMurojaatFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<AdminMurojaatFormData | null>(null);

  const handleFieldChange = <K extends keyof AdminMurojaatFormData>(
    field: K,
    value: AdminMurojaatFormData[K],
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

    const validationErrors = validateAdminMurojaatForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("Iltimos, barcha majburiy maydonlarni to‘g‘ri to‘ldiring.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const trimmedData: AdminMurojaatFormData = {
      fullName: formData.fullName.trim(),
      contact: formData.contact.trim(),
      region: formData.region,
      university: formData.university.trim(),
      faculty: formData.faculty.trim(),
      course: formData.course,
      appealType: formData.appealType,
      message: formData.message.trim(),
    };

    const result = await submitAdminMurojaat(trimmedData);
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
    formData.contact.trim(),
    formData.region,
    formData.university.trim(),
    formData.faculty.trim(),
    formData.course,
    formData.appealType,
    formData.message.trim(),
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-3 pb-16 sm:px-6 md:px-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-foreground shadow-xs transition-colors hover:bg-muted sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-primary" />
            <span>Bosh sahifaga qaytish</span>
          </button>

          <div className="flex items-center gap-2 sm:border-l sm:border-border sm:pl-3">
            <MessageSquare className="h-5 w-5 shrink-0 text-primary" />
            <h1 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Admin ga murojaat
            </h1>
          </div>
        </div>

        <p className="text-xs font-medium text-muted-foreground">Savol · Taklif · Muammo</p>
      </div>

      {/* Main Two-Zone Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section
          aria-label="Admin ga murojaat formasi"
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
                    Murojaatingiz muvaffaqiyatli yuborildi
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Sizning{" "}
                    <span className="font-semibold text-foreground">
                      {submittedRecord.appealType.toLowerCase()}
                    </span>{" "}
                    murojaatingiz qayd etildi va admin pochtasiga yuborildi.
                  </p>
                </div>
              </div>

              <dl className="grid gap-x-6 gap-y-4 border-y border-border py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Ism-familiya</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.fullName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">
                    Telefon / Telegram
                  </dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.contact}</dd>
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
                  <dt className="text-xs font-semibold text-muted-foreground">Fakultet va kurs</dt>
                  <dd className="mt-1 font-bold text-foreground">
                    {submittedRecord.faculty} · {submittedRecord.course}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">Murojaat turi</dt>
                  <dd className="mt-1 font-bold text-foreground">{submittedRecord.appealType}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold text-muted-foreground">Murojaat matni</dt>
                  <dd className="mt-1 whitespace-pre-wrap leading-relaxed text-foreground">
                    {submittedRecord.message}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-all hover:opacity-95 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Yangi murojaat yuborish</span>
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
                  Admin ga savol, taklif yoki muammo yuborish
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Avval shaxsiy va o‘quv ma’lumotlaringizni kiriting, so‘ng murojaat turini tanlab
                  xabaringizni yozib yuboring.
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
                <div className="space-y-1.5">
                  <label
                    htmlFor="murojaat-fullName"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Ism-familiya <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="murojaat-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    placeholder="Masalan: Karimov Sardor"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "murojaat-err-fullName" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.fullName ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="murojaat-err-fullName" className="text-xs font-medium text-destructive">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Telefon / Telegram */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="murojaat-contact"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Telefon / Telegram <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="murojaat-contact"
                    name="contact"
                    type="text"
                    autoComplete="tel"
                    required
                    value={formData.contact}
                    onChange={(e) => handleFieldChange("contact", e.target.value)}
                    placeholder="Masalan: +998 90 123 45 67 yoki @username"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? "murojaat-err-contact" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.contact ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.contact && (
                    <p id="murojaat-err-contact" className="text-xs font-medium text-destructive">
                      {errors.contact}
                    </p>
                  )}
                </div>

                {/* 2. Viloyat (scrollable dropdown) */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="murojaat-region"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Viloyat (hudud) <span className="text-destructive">*</span>
                  </label>
                  <RegionSelect
                    id="murojaat-region"
                    value={formData.region}
                    onChange={(region) => handleFieldChange("region", region)}
                    hasError={Boolean(errors.region)}
                    describedBy={errors.region ? "murojaat-err-region" : undefined}
                  />
                  {errors.region && (
                    <p id="murojaat-err-region" className="text-xs font-medium text-destructive">
                      {errors.region}
                    </p>
                  )}
                </div>

                {/* 3. Universitet */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="murojaat-university"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Universitet <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="murojaat-university"
                    name="university"
                    type="text"
                    required
                    value={formData.university}
                    onChange={(e) => handleFieldChange("university", e.target.value)}
                    placeholder="Masalan: Navoiy davlat universiteti"
                    aria-invalid={Boolean(errors.university)}
                    aria-describedby={errors.university ? "murojaat-err-university" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.university ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.university && (
                    <p
                      id="murojaat-err-university"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.university}
                    </p>
                  )}
                </div>

                {/* 4. Fakultet */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="murojaat-faculty"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Fakultet <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="murojaat-faculty"
                    name="faculty"
                    type="text"
                    required
                    value={formData.faculty}
                    onChange={(e) => handleFieldChange("faculty", e.target.value)}
                    placeholder="Masalan: Tabiiy fanlar va tibbiyot"
                    aria-invalid={Boolean(errors.faculty)}
                    aria-describedby={errors.faculty ? "murojaat-err-faculty" : undefined}
                    className={`min-h-[44px] w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.faculty ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.faculty && (
                    <p id="murojaat-err-faculty" className="text-xs font-medium text-destructive">
                      {errors.faculty}
                    </p>
                  )}
                </div>

                {/* 5. Kurs (1–4) */}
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

                {/* 6. Murojaat turi: Savol / Taklif / Muammo */}
                <fieldset className="space-y-2 border-t border-border pt-5 sm:col-span-2">
                  <legend className="text-sm font-semibold text-foreground">
                    Murojaat turi <span className="text-destructive">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3">
                    {APPEAL_TYPES.map((typeOption) => {
                      const isSelected = formData.appealType === typeOption;
                      return (
                        <button
                          key={typeOption}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleFieldChange("appealType", typeOption)}
                          className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-bold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground shadow-sm"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {typeOption}
                        </button>
                      );
                    })}
                  </div>
                  {errors.appealType && (
                    <p className="text-xs font-medium text-destructive">{errors.appealType}</p>
                  )}
                </fieldset>

                {/* 7. Murojaat matni */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="murojaat-message"
                    className="block text-sm font-semibold text-foreground"
                  >
                    {formData.appealType
                      ? `${formData.appealType} matni`
                      : "Savol, taklif yoki muammo matni"}{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="murojaat-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder={
                      APPEAL_PLACEHOLDERS[formData.appealType] ||
                      "Murojaatingizni batafsil yozib qoldiring..."
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "murojaat-err-message" : undefined}
                    className={`w-full resize-y rounded-xl border bg-background px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 ${
                      errors.message ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.message && (
                    <p id="murojaat-err-message" className="text-xs font-medium text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs text-muted-foreground tabular-nums">
                  To‘ldirildi: <span className="font-bold text-foreground">{filledCount} / 8</span>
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
                      <span>Murojaatni yuborish</span>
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
            <h3 className="text-base font-extrabold text-foreground">Murojaat tartibi</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Har bir murojaat alohida murojaatlar jadvaliga qayd etiladi va darhol platforma
              adminining elektron pochtasiga yuboriladi.
            </p>
          </div>

          <ol className="space-y-4 border-t border-border pt-5 text-sm">
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">01. Talaba va aloqa ma’lumotlari</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Ism-familiya, telefon yoki Telegram, viloyat, universitet, fakultet va kursingizni
                to‘liq to‘ldiring.
              </p>
            </li>
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">02. Murojaat turini tanlang</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Savol, Taklif yoki Muammo bandlaridan mosini tanlab xabar matnini yozing.
              </p>
            </li>
            <li className="space-y-0.5">
              <p className="font-bold text-foreground">03. Alohida jadval va Gmail xabari</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Ma’lumotlar «Murojaatlar» varag‘iga yoziladi va admin elektron pochtasiga darhol
                yetkaziladi.
              </p>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  );
}
