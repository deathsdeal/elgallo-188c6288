import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { emailShop, esc, json, looksAutomated, row } from "@/lib/forms";

const ConsentSchema = z.object({
  fullName: z.string().trim().min(1).max(200),
  dateOfBirth: z.string().min(1).max(50),
  address: z.string().max(500).optional().default(""),
  city: z.string().max(100).optional().default(""),
  state: z.string().max(100).optional().default(""),
  zip: z.string().max(20).optional().default(""),
  phone: z.string().max(50).optional().default(""),
  email: z.string().email().max(200),
  emergencyName: z.string().max(200).optional().default(""),
  emergencyPhone: z.string().max(50).optional().default(""),
  tattooDescription: z.string().max(2000).optional().default(""),
  tattooLocation: z.string().max(200).optional().default(""),
  artist: z.string().max(100).optional().default("El Gallo"),
  ackAge: z.boolean(),
  ackSober: z.boolean(),
  ackNotPregnant: z.boolean(),
  ackNoConditions: z.boolean(),
  ackAftercare: z.boolean(),
  ackPermanent: z.boolean(),
  ackHealing: z.boolean(),
  ackPhotos: z.boolean().optional().default(false),
  ackRelease: z.boolean(),
  medicalConditions: z.string().max(2000).optional().default(""),
  signature: z.string().trim().min(1).max(200),
  signedDate: z.string().min(1).max(50),
});

export const Route = createFileRoute("/api/public/consent")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body: unknown = await request.json().catch(() => null);
        if (looksAutomated(body)) return json({ ok: true });

        const parsed = ConsentSchema.safeParse(body);
        if (!parsed.success) {
          return json(
            {
              error:
                "Please check the form: full legal name, date of birth, a valid email, your typed signature and the date are required.",
            },
            400,
          );
        }
        const data = parsed.data;

        const required = [
          data.ackAge,
          data.ackSober,
          data.ackNotPregnant,
          data.ackNoConditions,
          data.ackAftercare,
          data.ackPermanent,
          data.ackHealing,
          data.ackRelease,
        ];
        if (!required.every(Boolean)) {
          return json({ error: "Please check every required acknowledgment box." }, 400);
        }

        const check = (label: string, v: boolean) =>
          `<li style="margin:4px 0;">${v ? "☑" : "☐"} ${esc(label)}</li>`;

        const html = `
<div style="font-family:Georgia,serif;max-width:720px;margin:0 auto;color:#1a1a1a;">
  <h1 style="border-bottom:3px double #7a1a1a;padding-bottom:8px;color:#7a1a1a;">Tattoo Consent & Release Form</h1>
  <p style="color:#555;">Submitted via elgallotattoo.com — ${esc(new Date().toUTCString())}</p>

  <h2 style="color:#7a1a1a;margin-top:24px;">Client Information</h2>
  <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
    ${row("Full Name", data.fullName)}
    ${row("Date of Birth", data.dateOfBirth)}
    ${row("Email", data.email)}
    ${row("Phone", data.phone)}
    ${row("Address", data.address)}
    ${row("City / State / Zip", `${data.city} ${data.state} ${data.zip}`.trim())}
    ${row("Emergency Contact", `${data.emergencyName} — ${data.emergencyPhone}`)}
  </table>

  <h2 style="color:#7a1a1a;margin-top:24px;">Tattoo Details</h2>
  <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
    ${row("Artist", data.artist)}
    ${row("Placement", data.tattooLocation)}
    ${row("Description", data.tattooDescription)}
    ${row("Medical Conditions / Meds", data.medicalConditions)}
  </table>

  <h2 style="color:#7a1a1a;margin-top:24px;">Acknowledgments</h2>
  <ul style="font-family:Arial,sans-serif;font-size:14px;list-style:none;padding-left:0;">
    ${check("I am at least 18 years of age and have provided valid ID.", data.ackAge)}
    ${check("I am not under the influence of alcohol or drugs.", data.ackSober)}
    ${check("I am not pregnant or nursing.", data.ackNotPregnant)}
    ${check("I do not have any medical conditions that would prevent me from being tattooed (or have disclosed them above).", data.ackNoConditions)}
    ${check("I have received and understand aftercare instructions.", data.ackAftercare)}
    ${check("I understand a tattoo is a permanent modification of my skin.", data.ackPermanent)}
    ${check("I understand healing varies and results are not guaranteed.", data.ackHealing)}
    ${check("I consent to photographs of my tattoo being used for portfolio/promotional purposes.", data.ackPhotos)}
    ${check("I release the artist and studio from all liability related to this procedure.", data.ackRelease)}
  </ul>

  <h2 style="color:#7a1a1a;margin-top:24px;">Signature</h2>
  <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
    ${row("Signed (typed)", data.signature)}
    ${row("Date", data.signedDate)}
  </table>

  <p style="margin-top:24px;font-size:12px;color:#666;">This consent was submitted electronically. The typed signature above serves as the client's legally binding signature under applicable electronic signature laws.</p>
</div>`;

        return emailShop({
          fromName: "El Gallo Consent",
          subject: `Tattoo Consent — ${data.fullName}`,
          html,
          replyTo: data.email,
        });
      },
    },
  },
});
