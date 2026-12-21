/**
 * Shared server-side helpers for the booking and consent forms.
 * Used only inside the server handlers of the /api/public routes; it reads
 * the email key from the server environment, never from the page.
 *
 * Environment (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY   required. A Resend API key allowed to send from FORM_FROM_EMAIL's domain.
 *   FORM_TO_EMAIL    optional. Inbox that receives the forms. Default below.
 *   FORM_FROM_EMAIL  optional. Sending address. Default below.
 */

const DEFAULT_TO = "tattoo@wytacticaltech.com";
const DEFAULT_FROM = "website@send.wytacticaltech.com";

/** Real people take longer than this to fill in a form; most bots don't. */
const MIN_FILL_MS = 3000;

/** Shown to visitors whenever a form can't be delivered, whatever the cause. */
export const DELIVERY_FAILED =
  "Your form couldn't be sent right now. Please call or text (442) 677-3344, or message @el_gallo_tattoo on Instagram.";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const row = (label: string, value: string) =>
  `<tr><td style="padding:6px 12px;border:1px solid #ddd;background:#faf7f0;font-weight:600;width:220px;">${esc(label)}</td><td style="padding:6px 12px;border:1px solid #ddd;">${esc(value || "—")}</td></tr>`;

/**
 * True when a submission looks automated: the hidden "website" field was filled in,
 * or the form was sent faster than a person could type it (or without the timer at all).
 * Such submissions get a normal "sent" reply but no email goes out.
 */
export function looksAutomated(body: unknown): boolean {
  if (!body || typeof body !== "object") return true;
  const { website, fillMs } = body as { website?: unknown; fillMs?: unknown };
  if (typeof website === "string" && website.trim() !== "") return true;
  return typeof fillMs !== "number" || fillMs < MIN_FILL_MS;
}

export const json = (body: unknown, status = 200) => Response.json(body, { status });

/** Email the shop. Returns a Response to send back to the browser. */
export async function emailShop(options: {
  fromName: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[forms] RESEND_API_KEY is not set; form was not delivered.");
    return json({ error: DELIVERY_FAILED }, 503);
  }

  const to = process.env.FORM_TO_EMAIL || DEFAULT_TO;
  const from = process.env.FORM_FROM_EMAIL || DEFAULT_FROM;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: `${options.fromName} <${from}>`,
        to: [to],
        reply_to: options.replyTo,
        subject: options.subject,
        html: options.html,
      }),
    });
    if (!res.ok) {
      console.error(`[forms] Resend failed [${res.status}]: ${await res.text()}`);
      return json({ error: DELIVERY_FAILED }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[forms] Resend request failed:", err);
    return json({ error: DELIVERY_FAILED }, 502);
  }
}
