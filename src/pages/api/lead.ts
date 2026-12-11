import type { APIRoute } from "astro";
import { business } from "~/data/business";
import { escapeHtml, sendResendEmail } from "~/lib/resend";

export const prerender = false;

const IGNORED_FIELDS = new Set(["_redirect", "_gotcha", "_subject"]);

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const contentType = request.headers.get("content-type") || "";

  const entries: Record<string, string> = {};
  try {
    if (contentType.includes("application/json")) {
      const raw = (await request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(raw || {})) {
        if (typeof v === "string" || typeof v === "number") {
          entries[k] = String(v).trim();
        }
      }
    } else {
      const form = await request.formData();
      for (const [k, v] of form.entries()) {
        if (typeof v === "string") {
          entries[k] = v.trim();
        }
      }
    }
  } catch {
    return jsonResponse({ error: "Invalid form submission" }, 400);
  }

  // Honeypot trap
  if (entries._gotcha) {
    return wantsJson
      ? jsonResponse({ ok: true, next: "/thank-you" }, 200)
      : Response.redirect(new URL("/thank-you", request.url), 303);
  }

  const email = (entries.email || entries._replyto || "").trim();
  const name = (entries.name || "").trim();
  const source = (
    entries.source ||
    entries.inquiry_type ||
    entries.offer ||
    "Website Inquiry"
  ).trim();
  const subjectLine =
    (entries._subject || "").trim() || `New Lilos Growth Lead: ${name || email || source}`;

  if (!email && !entries.mobile && !entries.phone) {
    return jsonResponse({ error: "Please provide an email address or phone number." }, 400);
  }

  const cleanRows = Object.entries(entries).filter(
    ([k, v]) => !IGNORED_FIELDS.has(k) && Boolean(v)
  );

  const tableRowsHtml = cleanRows
    .map(
      ([k, v]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;width:170px;text-transform:capitalize;">
          ${escapeHtml(k.replace(/^_/, "").replace(/_/g, " "))}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap;">
          ${escapeHtml(v)}
        </td>
      </tr>`
    )
    .join("");

  const ownerHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:620px;margin:0 auto;color:#111827;">
      <div style="background:#111923;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#fdba74;font-weight:700;">New Website Lead</div>
        <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(subjectLine)}</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e5e7eb;">
        ${tableRowsHtml}
      </table>
    </div>
  `;
  const ownerText = cleanRows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const notifyTo =
    (import.meta.env.LEAD_NOTIFY_EMAIL || process.env.LEAD_NOTIFY_EMAIL || "").trim() ||
    business.email;

  const sent = await sendResendEmail({
    to: notifyTo,
    subject: subjectLine,
    html: ownerHtml,
    text: ownerText,
    replyTo: email && email.includes("@") ? email : undefined,
  });

  if (!sent) {
    return jsonResponse({ error: "Email delivery unavailable. Please try again." }, 502);
  }

  // Send polite confirmation receipt to prospect when valid email is provided
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const firstName = name ? name.split(/\s+/)[0] : "there";
    await sendResendEmail({
      to: email,
      subject: "We received your request — Lilos Growth",
      replyTo: notifyTo,
      text: `Hi ${firstName},\n\nThanks for reaching out to Lilos Growth. We received your details and will follow up within 1 business day.\n\nWant to preview a live redesign of your website right now? Try our instant preview builder:\nhttps://lilosgrowth.com/free-website-preview\n\n— Mike\nLilos Growth\n${business.phoneDisplay}`,
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;color:#111923;line-height:1.6;">
          <p>Hi ${escapeHtml(firstName)},</p>
          <p>Thanks for reaching out to <strong>Lilos Growth</strong>. We received your request and will get back to you within 1 business day.</p>
          <p style="margin:24px 0;">
            <a href="https://lilosgrowth.com/free-website-preview" style="display:inline-block;background:#f56b2a;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">
              Generate a Free Live Website Preview →
            </a>
          </p>
          <p style="color:#6b7280;font-size:14px;">— Mike at Lilos Growth<br/>${escapeHtml(business.phoneDisplay)}</p>
        </div>
      `,
    }).catch(() => undefined);
  }

  if (wantsJson) {
    return jsonResponse({ ok: true, next: "/thank-you" }, 200);
  }
  const redirectTarget = entries._redirect || "/thank-you";
  return Response.redirect(new URL(redirectTarget, request.url), 303);
};
