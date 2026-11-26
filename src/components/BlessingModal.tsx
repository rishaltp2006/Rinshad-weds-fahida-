import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { WEDDING } from "@/config/wedding";
import { cn } from "@/utils/cn";
import {
  BlessingError,
  COUNTRIES,
  LIMITS,
  newBlessingId,
  submitBlessing,
  validateBlessing,
  type Blessing,
  type BlessingInput,
  type FieldErrors,
} from "@/utils/blessings";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Divider, FloralCorner } from "./ornaments";
import { HeartIcon, XIcon } from "./icons";

type Form = {
  name: string;
  relationChoice: string;
  relationOther: string;
  dial: string;
  phone: string;
  message: string;
  company: string;
};

const EMPTY_FORM: Form = { name: "", relationChoice: "", relationOther: "", dial: "91", phone: "", message: "", company: "" };
const ERROR_ORDER: (keyof FieldErrors)[] = ["name", "relation", "phone", "message"];

export function BlessingModal({
  existing,
  onClose,
  onSubmitted,
  onViewWall,
}: {
  existing: Blessing[];
  onClose: () => void;
  onSubmitted: (blessing: Blessing | null) => void;
  onViewWall: () => void;
}) {
  useScrollLock(true);
  const uid = useId();
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [phase, setPhase] = useState<"form" | "sending" | "success">("form");
  const openedAt = useRef(Date.now());
  const attemptId = useRef(newBlessingId()); // reused on retries → never saved twice
  const busyRef = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const busy = phase === "sending";
  busyRef.current = busy;

  // Focus the first field on open; give focus back to the trigger button on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 120);
    return () => {
      window.clearTimeout(timer);
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busyRef.current) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const update = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    const field: keyof FieldErrors | null =
      key === "relationChoice" || key === "relationOther"
        ? "relation"
        : key === "dial" || key === "phone"
          ? "phone"
          : key === "name" || key === "message"
            ? key
            : null;
    if (field && errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (submitError) setSubmitError("");
  };

  const focusFirstError = (errs: FieldErrors) => {
    const first = ERROR_ORDER.find((k) => errs[k]);
    if (!first) return;
    const el = panelRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busyRef.current) return;

    const input: BlessingInput = {
      name: form.name,
      relation: form.relationChoice === "Other" ? form.relationOther : form.relationChoice,
      dial: form.dial,
      phone: form.phone,
      message: form.message,
      company: form.company,
      openedAt: openedAt.current,
    };

    const { errors: errs } = validateBlessing(input);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    busyRef.current = true;
    setPhase("sending");
    setSubmitError("");
    try {
      const saved = await submitBlessing(input, existing, attemptId.current);
      onSubmitted(saved);
      setPhase("success");
    } catch (err) {
      setPhase("form");
      if (err instanceof BlessingError) {
        if (err.fields) {
          setErrors(err.fields);
          focusFirstError(err.fields);
        }
        setSubmitError(err.message);
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } finally {
      busyRef.current = false;
    }
  };

  const country = COUNTRIES.find((c) => c.dial === form.dial) ?? COUNTRIES[0];
  const relationIsOther = form.relationChoice === "Other";
  const errId = (field: keyof FieldErrors) => (errors[field] ? `${uid}-${field}-error` : undefined);

  return createPortal(
    <div
      className="fade-in fixed inset-0 z-[95] flex items-end justify-center bg-forest-night/80 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busyRef.current) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        className="zoom-in relative max-h-[94svh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[2rem] border border-gold/40 bg-ivory px-5 pb-8 pt-11 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.65)] sm:rounded-[2rem] sm:px-9"
      >
        <div className="bg-islamic-emerald pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_50%_0%,rgba(22,101,76,0.09),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-2.5 rounded-t-[1.6rem] border border-gold/20 sm:rounded-[1.6rem]" />
        <FloralCorner className="pointer-events-none absolute left-0 top-0 w-20 sm:w-24" />
        <FloralCorner className="pointer-events-none absolute right-0 top-0 w-20 -scale-x-100 sm:w-24" />

        <button
          type="button"
          onClick={onClose}
          disabled={busy}
          aria-label="Close blessing form"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-gold/40 bg-white/80 text-forest transition hover:bg-forest hover:text-gold-light disabled:opacity-50"
        >
          <XIcon className="size-4" />
        </button>

        {phase === "success" ? (
          <div className="relative py-4 text-center" role="status" aria-live="polite">
            <span className="pulse-ring mx-auto grid size-20 place-items-center rounded-full border border-gold/60 bg-forest text-gold-light shadow-[0_15px_35px_-12px_rgba(4,31,22,0.7)]">
              <HeartIcon className="size-9" />
            </span>
            <p className="mt-6 font-script text-[2.6rem] leading-none text-gold-dark">Jazakallahu Khairan</p>
            <p className="mx-auto mt-4 max-w-sm font-serif text-[1.6rem] font-semibold leading-snug text-forest">
              Thank you for your love and blessings! ❤️
            </p>
            <Divider className="mx-auto mt-5 w-36" />
            <p className="mx-auto mt-4 max-w-sm font-serif text-lg italic text-ink/65">
              Your blessing now shines among the wishes from our loved ones.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={onViewWall} className="btn btn-emerald">
                View Blessings
              </button>
              <button type="button" onClick={onClose} className="btn btn-outline-emerald">
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <div className="text-center">
              <p className="font-display text-[10px] tracking-[0.34em] text-gold-dark">
                {WEDDING.groom.name} &amp; {WEDDING.bride.name}
              </p>
              <h2 id={`${uid}-title`} className="mt-2 font-script text-[2.7rem] leading-none text-gold-dark sm:text-5xl">
                Send Your Blessings
              </h2>
              <Divider className="mx-auto mt-4 w-40" />
              <p className="mt-4 font-serif text-lg italic text-ink/65">Share your wishes and duas for the happy couple.</p>
            </div>

            <form noValidate onSubmit={onSubmit} className="relative mt-7 space-y-5">
              {/* Honeypot — invisible to people, irresistible to spam bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] top-0 size-px overflow-hidden">
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                  />
                </label>
              </div>

              {/* Name */}
              <div>
                <label htmlFor={`${uid}-name`} className="field-label">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={`${uid}-name`}
                  data-field="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={LIMITS.name.max}
                  placeholder="Your full name"
                  className="field"
                  aria-invalid={!!errors.name}
                  aria-describedby={errId("name")}
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                />
                {errors.name && (
                  <p id={errId("name")} className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Relation */}
              <div>
                <label htmlFor={`${uid}-relation`} className="field-label">
                  Relation <span aria-hidden="true">*</span>
                </label>
                <select
                  id={`${uid}-relation`}
                  data-field="relation"
                  name="relation"
                  required
                  className={cn("field field-select", !form.relationChoice && "text-ink/45 italic")}
                  aria-invalid={!!errors.relation && !relationIsOther}
                  aria-describedby={errId("relation")}
                  value={form.relationChoice}
                  onChange={(e) => update("relationChoice", e.target.value)}
                >
                  <option value="" disabled>
                    Choose your relation
                  </option>
                  {WEDDING.blessings.relations.map((r) => (
                    <option key={r} value={r} className="not-italic text-forest">
                      {r}
                    </option>
                  ))}
                </select>
                {relationIsOther && (
                  <input
                    type="text"
                    name="relation-other"
                    data-field={relationIsOther ? "relation" : undefined}
                    autoFocus
                    maxLength={LIMITS.relation.max}
                    placeholder="Type your relation (e.g. Teacher)"
                    aria-label="Your relation to the couple"
                    className="field mt-3"
                    aria-invalid={!!errors.relation}
                    aria-describedby={errId("relation")}
                    value={form.relationOther}
                    onChange={(e) => update("relationOther", e.target.value)}
                  />
                )}
                {errors.relation && (
                  <p id={errId("relation")} className="field-error">
                    {errors.relation}
                  </p>
                )}
              </div>

              {/* Contact */}
              <div>
                <label htmlFor={`${uid}-phone`} className="field-label">
                  Contact <span aria-hidden="true">*</span>
                </label>
                <div className="flex gap-2">
                  <div className="relative shrink-0">
                    <select
                      aria-label="Country code"
                      name="country-code"
                      className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
                      value={form.dial}
                      onChange={(e) => update("dial", e.target.value)}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.iso} value={c.dial}>
                          {c.flag} {c.name} (+{c.dial})
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden="true"
                      className="field field-select flex h-full w-auto items-center gap-1.5 whitespace-nowrap peer-focus:border-gold peer-focus:shadow-[0_0_0_4px_rgb(201_164_92_/_0.18)]"
                    >
                      <span className="text-[1.05rem] leading-none">{country.flag}</span>+{country.dial}
                    </span>
                  </div>
                  <input
                    id={`${uid}-phone`}
                    data-field="phone"
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel-national"
                    required
                    maxLength={20}
                    placeholder={country.dial === "91" ? "98765 43210" : "Phone number"}
                    className="field min-w-0 flex-1"
                    aria-invalid={!!errors.phone}
                    aria-describedby={[errId("phone"), `${uid}-phone-hint`].filter(Boolean).join(" ")}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                  />
                </div>
                {errors.phone ? (
                  <p id={errId("phone")} className="field-error">
                    {errors.phone}
                  </p>
                ) : null}
                <p id={`${uid}-phone-hint`} className="field-hint">
                  🔒 Kept private — your number is never shown on the website.
                </p>
              </div>

              {/* Blessings */}
              <div>
                <label htmlFor={`${uid}-message`} className="field-label">
                  Blessings <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={`${uid}-message`}
                  data-field="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={LIMITS.message.max}
                  placeholder="Write your wishes and blessings for the couple..."
                  className="field min-h-36 resize-y leading-relaxed"
                  aria-invalid={!!errors.message}
                  aria-describedby={errId("message")}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                />
                <div className="mt-1 flex items-start gap-3">
                  {errors.message && (
                    <p id={errId("message")} className="field-error !mt-0 flex-1">
                      {errors.message}
                    </p>
                  )}
                  <span className="ml-auto shrink-0 font-serif text-sm text-ink/45" aria-hidden="true">
                    {form.message.length} / {LIMITS.message.max}
                  </span>
                </div>
              </div>

              <button type="submit" disabled={busy} className="btn btn-gold w-full !text-[0.78rem]">
                {busy ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-forest-night/25 border-t-forest-night" />
                    Sending…
                  </>
                ) : (
                  "Send Blessings ❤️"
                )}
              </button>

              <p role="alert" aria-live="assertive" className={cn("text-center field-error !mt-3", !submitError && "hidden")}>
                {submitError}
              </p>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
