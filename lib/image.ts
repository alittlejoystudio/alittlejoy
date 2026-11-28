export const MAX_SLIP_BYTES = 4 * 1024 * 1024;

const PASSTHROUGH = ["image/jpeg", "image/png", "image/webp"];

// Shrinks a payment-slip photo so it uploads quickly and stays under the size limit.
// Returns null when the file is not an accepted type or is still too large.
export async function prepareSlip(file: File): Promise<File | null> {
  if (file.type === "application/pdf") {
    return file.size <= MAX_SLIP_BYTES ? file : null;
  }
  if (!file.type.startsWith("image/")) return null;

  try {
    const bitmap = await createImageBitmap(file);
    const maxSide = 1600;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85)
    );
    if (!blob) throw new Error("no blob");
    if (blob.size > MAX_SLIP_BYTES) return null;
    const name = file.name.replace(/\.[^.]+$/, "") || "slip";
    return new File([blob], `${name}.jpg`, { type: "image/jpeg" });
  } catch {
    // Could not re-encode (for example an unusual format): send the original if allowed.
    if (PASSTHROUGH.includes(file.type) && file.size <= MAX_SLIP_BYTES) return file;
    return null;
  }
}
