import { createFileRoute } from "@tanstack/react-router";

/**
 * Stores one reference photo from the booking form and returns its link.
 * The browser shrinks each photo to a JPEG first (see lib/photos.ts), then
 * posts the raw bytes here. The link goes into the booking email.
 *
 * Needs BLOB_READ_WRITE_TOKEN, which Vercel sets from the connected Blob store.
 */

/** Photos are shrunk before upload, so anything bigger than this isn't from the form. */
const MAX_BYTES = 2 * 1024 * 1024;

const fail = (message: string, status: number) => Response.json({ error: message }, { status });

export const Route = createFileRoute("/api/reference-photo")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Only accept uploads sent from this site's own pages.
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).host !== new URL(request.url).host) {
          return fail("Not allowed.", 403);
        }

        const bytes = new Uint8Array(await request.arrayBuffer());
        if (bytes.length === 0 || bytes.length > MAX_BYTES) {
          return fail("That photo is too large.", 413);
        }
        // JPEG files start with FF D8 FF.
        if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
          return fail("Only photos can be attached.", 415);
        }

        try {
          // Loaded here so the storage library stays out of the page's own code.
          const { put } = await import("@vercel/blob");
          const day = new Date().toISOString().slice(0, 10);
          const blob = await put(`booking-references/${day}/reference.jpg`, Buffer.from(bytes), {
            access: "public",
            addRandomSuffix: true,
            contentType: "image/jpeg",
          });
          return Response.json({ url: blob.url });
        } catch (err) {
          console.error("[reference-photo] upload failed:", err);
          return fail("The photo couldn't be saved.", 502);
        }
      },
    },
  },
});
