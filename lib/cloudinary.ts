// Makes a photo small, then uploads it to Cloudinary and returns its web address.

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

export const cloudinaryReady = Boolean(CLOUD_NAME && PRESET);

// Shrinks a photo in the browser: max 1600px wide, saved as a JPEG.
// A 5 MB phone photo usually becomes around 200-400 KB.
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not read the photo."))), "image/jpeg", 0.8)
  );
}

// Makes a name nobody has used before, like "kaf/1735050000000-x7k2m9".
// Without this, every photo could get the same name and Cloudinary would return the first photo again.
function uniqueName() {
  return `kaf/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Uploads one photo. Returns the photo's web address.
export async function uploadPhoto(file: File): Promise<string> {
  if (!cloudinaryReady) throw new Error("Photo upload is not set up yet.");
  const small = await shrink(file);
  const form = new FormData();
  form.append("file", small);
  form.append("upload_preset", PRESET as string);
  form.append("public_id", uniqueName());
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  if (!res.ok) throw new Error("Photo upload failed. Please try again.");
  return data.secure_url as string;
}