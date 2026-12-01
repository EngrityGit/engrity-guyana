import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { forms, RESUME_MAX_BYTES, RESUME_TYPES, type FormKind } from "@/lib/forms";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// --- In-memory rate limiting (6 requests per 10 minutes per IP) ---
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);

  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) hits.clear();
  return recent.length > 6;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const fail = (error: string, status = 400, fieldErrors?: Record<string, string>) =>
  NextResponse.json({ ok: false, error, fieldErrors }, { status });

export async function POST(req: Request) {
  // 1. Rate limiting check
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return fail("Too many requests. Please wait a few minutes and try again.", 429);
  }

  // 2. Parse form submission
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return fail("Invalid form submission.");
  }

  const kind = String(fd.get("_kind") ?? "") as FormKind;
  const def = forms[kind];
  if (!def) return fail("Unknown form.");

  // 3. Spam checks (Honeypot + Submission timing)
  if (String(fd.get("website") ?? "").trim()) {
    return NextResponse.json({ ok: true }); // Silent drop for bots
  }
  if (Number(fd.get("_elapsed") ?? 0) < 1500) {
    return fail("Please take a moment to complete the form and try again.");
  }

  // 4. Validate fields & extract attachments
  const fieldErrors: Record<string, string> = {};
  const rows: { label: string; value: string }[] = [];
  const attachments: { filename: string; content: Buffer }[] = [];
  let senderEmail = "";

  for (const f of def.fields) {
    const raw = fd.get(f.name);

    if (f.type === "file") {
      const file = raw instanceof File && raw.size ? raw : null;
      if (!file) {
        if (f.required) fieldErrors[f.name] = "Please attach your resume.";
        continue;
      }
      const okType = RESUME_TYPES.includes(file.type) || /\.(pdf|docx?)$/i.test(file.name);
      if (file.size > RESUME_MAX_BYTES || !okType) {
        fieldErrors[f.name] = "Invalid file (PDF/DOC/DOCX up to 5 MB).";
        continue;
      }

      attachments.push({
        filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 120),
        content: Buffer.from(await file.arrayBuffer()),
      });
      rows.push({ label: f.label, value: `Attached: ${file.name}` });
      continue;
    }

    if (f.type === "checkbox") {
      const on = raw === "on";
      if (f.required && !on) fieldErrors[f.name] = "Consent is required.";
      rows.push({ label: f.label || "Consent", value: on ? "Yes" : "No" });
      continue;
    }

    const v = String(raw ?? "").trim().slice(0, f.maxLength ?? 500);
    if (f.required && !v) {
      fieldErrors[f.name] = "This field is required.";
      continue;
    }
    if (f.type === "email" && v) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        fieldErrors[f.name] = "Enter a valid email address.";
        continue;
      }
      senderEmail = v;
    }
    if (f.type === "select" && v && f.options && !f.options.includes(v)) {
      fieldErrors[f.name] = "Invalid selection.";
      continue;
    }

    if (v) rows.push({ label: f.label, value: v });
  }

  if (Object.keys(fieldErrors).length) {
    return fail("Please check the highlighted fields.", 422, fieldErrors);
  }

  const replyTo = senderEmail || String(fd.get("email") ?? "").trim();
  const page = String(fd.get("_page") ?? "").slice(0, 200);
  const senderName = String(fd.get("name") ?? "Website Visitor").slice(0, 80);
  const subject = `[${site.name}] ${def.subject} — ${senderName}`;

  // 5. Build HTML & Plaintext Content
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1b1b1b; max-width: 600px;">
      <h2 style="color: #0068eb;">${esc(def.subject)}</h2>
      <table cellpadding="8" style="width: 100%; border-collapse: collapse;">
        <tbody>
          ${rows
            .map(
              (r) => `
            <tr>
              <td style="border-bottom: 1px solid #e3e8f3; font-weight: bold; width: 35%;">${esc(r.label)}</td>
              <td style="border-bottom: 1px solid #e3e8f3; white-space: pre-wrap;">${esc(r.value)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <p style="color: #71717a; font-size: 12px; margin-top: 20px;">
        Submitted from: ${esc(page || "Direct")} · ${new Date().toUTCString()}
      </p>
    </div>
  `.trim();

  const text = `${def.subject}\n\n` + rows.map((r) => `${r.label}: ${r.value}`).join("\n");

  // 6. Send directly via Google SMTP
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // true for port 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${site.name} Inquiries" <${process.env.SMTP_USER}>`,
      to: process.env.INQUIRY_TO_EMAIL || process.env.SMTP_USER,
      replyTo: replyTo || undefined,
      subject,
      text,
      html,
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("[SMTP ERROR]:", err?.message || err);
    return fail("We could not send your request right now. Please try again shortly or contact us directly.", 500);
  }
}