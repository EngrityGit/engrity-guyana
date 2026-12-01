"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { forms, RESUME_MAX_BYTES, RESUME_TYPES, type Field, type FormKind } from "@/lib/forms";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const inputCls =
  "w-full rounded-2xl border-2 border-transparent bg-surface px-4 py-3.5 text-ink placeholder:text-ink/50 transition-colors focus:border-brand focus:bg-white focus:outline-none aria-[invalid=true]:border-signal";

type Status = "idle" | "sending" | "success" | "error";

/** One form component for every enquiry type. Fields come from lib/forms.ts (shared with the server validator). */
export function EnquiryForm({ kind, id }: { kind: FormKind; id?: string }) {
  const def = forms[kind];
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
    // Allow links like /book-consultation?topic=... to pre-select a field
    const q = new URLSearchParams(window.location.search);
    q.forEach((value, key) => {
      const el = formRef.current?.elements.namedItem(key);
      if (el instanceof HTMLSelectElement && [...el.options].some((o) => o.value === value)) el.value = value;
      else if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) { if (el.type !== "file" && el.type !== "checkbox") el.value = value; }
    });
  }, []);

  function validate(fd: FormData) {
    const errs: Record<string, string> = {};
    for (const f of def.fields) {
      const v = fd.get(f.name);
      if (f.type === "checkbox") { if (f.required && v !== "on") errs[f.name] = "Please tick this box to continue."; continue; }
      if (f.type === "file") {
        const file = v as File | null;
        if (!file || !file.size) { if (f.required) errs[f.name] = "Please attach your resume."; continue; }
        if (file.size > RESUME_MAX_BYTES) errs[f.name] = "File is larger than 5 MB.";
        else if (!RESUME_TYPES.includes(file.type) && !/\.(pdf|docx?)$/i.test(file.name)) errs[f.name] = "Please upload a PDF, DOC or DOCX file.";
        continue;
      }
      const s = String(v ?? "").trim();
      if (f.required && !s) errs[f.name] = "This field is required.";
      else if (f.type === "email" && s && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) errs[f.name] = "Enter a valid email address.";
      else if (f.type === "number" && s && (Number(s) < (f.min ?? 0) || Number.isNaN(Number(s)))) errs[f.name] = `Enter a number of ${f.min ?? 0} or more.`;
    }
    return errs;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs = validate(fd);
    setErrors(errs);
    setServerError("");
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    fd.set("_kind", kind);
    fd.set("_elapsed", String(Date.now() - startedAt.current));
    fd.set("_page", window.location.pathname);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      formRef.current?.reset();
    } catch {
      setServerError("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id={id} role="status" className="rounded-card bg-tint p-8 text-center md:p-12">
        <CheckCircle2 aria-hidden className="mx-auto size-14 text-brand" />
        <h3 className="text-h3 mt-5 font-extrabold text-brand">{def.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md">{def.successBody}</p>
        <div className="mt-7"><Button variant="white" arrow={false} onClick={() => setStatus("idle")}>Send another request</Button></div>
      </div>
    );
  }

  return (
    <form id={id} ref={formRef} onSubmit={onSubmit} noValidate aria-label={def.title} className="rounded-card bg-surface p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {def.fields.map((f) => <FieldControl key={f.name} f={f} uid={uid} error={errors[f.name]} />)}
      </div>

      {/* Honeypot — hidden from people, irresistible to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <p className="mt-6 text-sm text-ink">
        By submitting this form you agree to our <a href="/privacy-policy" className="font-semibold text-brand-ink underline underline-offset-2">Privacy Policy</a>. We only use your details to respond to your request.
      </p>

      <div aria-live="polite" className="mt-4 min-h-6">
        {status === "error" && (
          <p className="flex items-start gap-2 rounded-2xl bg-white p-4 font-semibold text-signal"><TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />{serverError}</p>
        )}
      </div>

      <div className="mt-4">
        <Button type="submit" size="lg" disabled={status === "sending"} arrow={status === "sending" ? false : "right"}>
          {status === "sending" ? (<span className="inline-flex items-center gap-2"><Loader2 aria-hidden className="size-5 animate-spin" />Sending…</span>) : def.submitLabel}
        </Button>
      </div>
    </form>
  );
}

function FieldControl({ f, uid, error }: { f: Field; uid: string; error?: string }) {
  const id = `${uid}-${f.name}`;
  const describedBy = [f.help ? `${id}-help` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  const common = { id, name: f.name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": f.required || undefined } as const;
  const wide = !f.half;

  let control: React.ReactNode;
  switch (f.type) {
    case "textarea":
      control = <textarea {...common} rows={5} maxLength={f.maxLength} placeholder={f.placeholder} className={cn(inputCls, "resize-y")} />;
      break;
    case "select":
      control = (
        <select {...common} defaultValue="" className={cn(inputCls, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231b1b1b%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-11")}>
          <option value="" disabled>Select…</option>
          {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
      break;
    case "file":
      control = <input {...common} type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className={cn(inputCls, "cursor-pointer file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-strong file:px-4 file:py-2 file:font-semibold file:text-white")} />;
      break;
    case "checkbox":
      return (
        <div className="sm:col-span-2">
          <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
            <input {...common} type="checkbox" className="mt-1 size-5 shrink-0 accent-[#0068eb]" />
            <span className="text-sm leading-relaxed text-ink">{f.label}{f.required && <span aria-hidden className="text-signal"> *</span>}</span>
          </label>
          {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-signal">{error}</p>}
        </div>
      );
    default:
      control = <input {...common} type={f.type} min={f.min} maxLength={f.maxLength} placeholder={f.placeholder} autoComplete={f.autoComplete} inputMode={f.type === "number" ? "numeric" : undefined} className={inputCls} />;
  }

  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {f.label}{f.required && <span aria-hidden className="text-signal"> *</span>}
      </label>
      {control}
      {f.help && <p id={`${id}-help`} className="mt-1.5 text-sm text-ink/80">{f.help}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-signal">{error}</p>}
    </div>
  );
}
