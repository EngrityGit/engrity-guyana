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

  // 4. Extract Job/Vacancy context if submitted from a specific career page
  const specificRole = String(
    fd.get("position") || fd.get("jobTitle") || fd.get("_jobTitle") || ""
  ).trim().slice(0, 100);

  // 5. Validate fields & extract attachments
  const fieldErrors: Record<string, string> = {};
  const rows: { label: string; value: string }[] = [];
  const attachments: { filename: string; content: Buffer }[] = [];
  let senderEmail = "";

  // If applied to a specific role, pin it to the top of the summary rows
  if (specificRole) {
    rows.push({ label: "Position Applied For", value: specificRole });
  }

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

  // Dynamic subject line: includes the job title if available
  const subjectRolePart = specificRole ? `Application: ${specificRole}` : def.subject;
  const subject = `[${site.name}] ${subjectRolePart} — ${senderName}`;

  // 6. Build HTML & Plaintext Content
  const html = `
    <div style="font-family: Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 620px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <div style="border-bottom: 2px solid #0068eb; padding-bottom: 12px; margin-bottom: 16px;">
        <h2 style="color: #0068eb; margin: 0 0 4px 0; font-size: 20px;">
          ${esc(specificRole ? `New Application: ${specificRole}` : def.subject)}
        </h2>
        <p style="margin: 0; color: #64748b; font-size: 14px;">Received via ${esc(site.name)} website</p>
      </div>

      <table cellpadding="10" style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <tbody>
          ${rows
            .map(
              (r) => `
            <tr>
              <td style="border-bottom: 1px solid #f1f5f9; font-weight: 600; width: 35%; color: #334155; font-size: 14px;">${esc(r.label)}</td>
              <td style="border-bottom: 1px solid #f1f5f9; color: #0f172a; font-size: 14px; white-space: pre-wrap;">${esc(r.value)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>

      ${
        attachments.length
          ? `<div style="margin-top: 16px; padding: 12px; background-color: #f8fafc; border-radius: 6px; font-size: 13px; color: #475569;">
              📎 <strong>Attached Resume:</strong> ${esc(attachments[0].filename)}
            </div>`
          : ""
      }

      <div style="color: #94a3b8; font-size: 12px; margin-top: 24px; padding-top: 12px; border-top: 1px solid #f1f5f9;">
        Submitted from: <a href="${esc(page)}" style="color: #64748b;">${esc(page || "Direct")}</a> · ${new Date().toUTCString()}
      </div>
    </div>
  `.trim();

  const text = `${def.subject}${specificRole ? ` - ${specificRole}` : ""}\n\n` +
    rows.map((r) => `${r.label}: ${r.value}`).join("\n") +
    (attachments.length ? `\n\nAttached: ${attachments[0].filename}` : "");

  // 7. Send directly via Google SMTP
  try {
    const port = Number(process.env.SMTP_PORT) || 465;
    const isSecure = port === 465;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: isSecure, // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // Google 16-character App Password
      },
      connectionTimeout: 10000, // 10s timeout to prevent serverless hanging
      greetingTimeout: 10000,
    });

    const destination = process.env.INQUIRY_TO_EMAIL || process.env.SMTP_USER;

    await transporter.sendMail({
      from: `"${site.name} Inquiries" <${process.env.SMTP_USER}>`,
      to: destination,
      replyTo: replyTo || undefined,
      subject,
      text,
      html,
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("[SMTP ERROR]:", err?.message || err);
    return fail(
      "We could not send your request right now. Please try again shortly or contact us directly.",
      500
    );
  }
}