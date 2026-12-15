export const prerender = false;

export async function POST({ request, locals }: { request: Request; locals: any }) {
  try {
    const data = await request.json();

    const apiKey =
      process.env.RESEND_API_KEY ||
      locals?.runtime?.env?.RESEND_API_KEY ||
      import.meta.env.RESEND_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "Missing RESEND_API_KEY in Vercel environment variables" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const rows = Object.entries(data)
      .filter(([, val]) => val !== "" && val !== null)
      .map(([key, val]) => {
        const label = key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        const formatted = Array.isArray(val) ? val.join(", ") : String(val);
        return `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#1B2A4A;width:35%;">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${formatted}</td>
        </tr>`;
      })
      .join("");

    const html = `
      <div style="font-family:sans-serif;max-width:680px;margin:0 auto;">
        <h2 style="color:#1B2A4A;">New Client Onboarding Submitted: ${data.client_name || "Client"}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Lilos Growth <mike@lilosgrowth.com>",
        to: ["mike@lilosgrowth.com"],
        reply_to: data.owner_email || undefined,
        subject: `Onboarding Completed: ${data.client_name || "New Client"}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      return new Response(
        JSON.stringify({ error: "Resend failed", details: errText }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || "Invalid request" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
}
