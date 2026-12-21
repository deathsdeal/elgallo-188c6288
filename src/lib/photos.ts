/** Reference photos on the booking form: shrink in the browser, then upload. */

export const MAX_PHOTOS = 3;

/** Longest side of the uploaded photo, in pixels. Plenty for a reference. */
const MAX_SIDE = 1600;

/** Shrink a photo to a JPEG no bigger than MAX_SIDE on its longest side. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  // White behind transparent images, so they don't turn black as JPEGs.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not encode photo"))),
      "image/jpeg",
      0.82,
    );
  });
}

/** Upload one photo and return its link. Throws if it can't be read or saved. */
export async function uploadPhoto(file: File): Promise<string> {
  const body = await shrink(file);
  const response = await fetch("/api/reference-photo", {
    method: "POST",
    headers: { "Content-Type": "image/jpeg" },
    body,
  });
  const result = (await response.json().catch(() => null)) as { url?: string } | null;
  if (!response.ok || !result?.url) throw new Error(`Upload failed (${response.status})`);
  return result.url;
}
