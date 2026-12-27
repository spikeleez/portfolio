export type MediaKind = "image" | "video";

export interface PreparedMedia {
  blob: Blob;
  extension: string;
}

export type MediaFailure = "unsupported" | "too-large" | "unreadable";

export class MediaError extends Error {
  readonly reason: MediaFailure;

  constructor(reason: MediaFailure) {
    super(reason);
    this.name = "MediaError";
    this.reason = reason;
  }
}

export const MAX_VIDEO_MB = 40;
export const MAX_IMAGE_MB = 10;
export const IMAGE_ACCEPT = "image/png,image/jpeg,image/webp,image/avif,image/gif";
export const VIDEO_ACCEPT = "video/mp4,video/webm";

const MAX_IMAGE_EDGE = 1920;
const WEBP_QUALITY = 0.85;
const BYTES_PER_MB = 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/webm": "webm",
};

export async function prepareMedia(file: File, kind: MediaKind): Promise<PreparedMedia> {
  const extension = EXTENSIONS[file.type];
  if (!extension || !file.type.startsWith(`${kind}/`)) throw new MediaError("unsupported");

  const original: PreparedMedia = { blob: file, extension };
  const isAnimated = file.type === "image/gif";
  const prepared = kind === "video" || isAnimated ? original : await compressImage(original);

  const limit = kind === "video" ? MAX_VIDEO_MB : MAX_IMAGE_MB;
  if (prepared.blob.size > limit * BYTES_PER_MB) throw new MediaError("too-large");
  return prepared;
}

async function compressImage(original: PreparedMedia): Promise<PreparedMedia> {
  const bitmap = await createImageBitmap(original.blob).catch(() => {
    throw new MediaError("unreadable");
  });
  const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", WEBP_QUALITY),
  );
  const isWebp = blob?.type === "image/webp";
  const isSmaller = blob !== null && (scale < 1 || blob.size < original.blob.size);
  return isWebp && isSmaller ? { blob, extension: "webp" } : original;
}
