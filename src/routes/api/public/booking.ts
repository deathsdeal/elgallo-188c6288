import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { emailShop, esc, json, looksAutomated, row } from "@/lib/forms";

const BookingSchema = z.object({
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(1).max(200),
  email: z.string().max(200).optional().default(""),
  placement: z.string().max(200).optional().default(""),
  size: z.string().max(200).optional().default(""),
  idea: z.string().max(2000).optional().default(""),
});

export const Route = createFileRoute("/api/public/booking")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body: unknown = await request.json().catch(() => null);
        if (looksAutomated(body)) return json({ ok: true });

        const parsed = BookingSchema.safeParse(body);
        if (!parsed.success) {
          return json(
            { error: "Please fill in your name and phone number, then send again." },
            400,
          );
        }
        const data = parsed.data;

        const html = `
<div style="font-family:Georgia,serif;max-width:720px;margin:0 auto;color:#1a1a1a;">
  <h1 style="border-bottom:3px double #7a1a1a;padding-bottom:8px;color:#7a1a1a;">Tattoo Booking Request</h1>
  <p style="color:#555;">Submitted via elgallotattoo.com — ${esc(new Date().toUTCString())}</p>

  <h2 style="color:#7a1a1a;margin-top:24px;">Client Request</h2>
  <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
    ${row("Name", data.name)}
    ${row("Phone", data.phone)}
    ${row("Email", data.email)}
    ${row("Placement", data.placement)}
    ${row("Approx. Size", data.size)}
    ${row("Idea / Description", data.idea)}
  </table>

  <p style="margin-top:24px;font-size:12px;color:#666;">This request was submitted through the website booking form.</p>
</div>`;

        return emailShop({
          fromName: "El Gallo Booking",
          subject: `Tattoo Booking Request — ${data.name}`,
          html,
          replyTo: data.email.includes("@") ? data.email : undefined,
        });
      },
    },
  },
});
