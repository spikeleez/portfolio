export interface EmbedVideoSource {
  kind: "embed";
  provider: string;
  embedUrl: string;
  watchUrl: string;
  posterUrl?: string;
}

export interface FileVideoSource {
  kind: "file";
  fileUrl: string;
  mimeType?: string;
}

export type VideoSource = EmbedVideoSource | FileVideoSource;

interface VideoProvider {
  name: string;
  resolve: (url: URL) => EmbedVideoSource | null;
}

const VIDEO_ID_PATTERN = /^[\w-]+$/;

const FILE_MIME_TYPES: Record<string, string> = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  webm: "video/webm",
  ogv: "video/ogg",
  ogg: "video/ogg",
  // Browsers reject "video/quicktime" even when they can decode the stream inside it.
  mov: "video/mp4",
};

function normalizeHost(url: URL): string {
  return url.hostname.replace(/^(www|m)\./, "");
}

function parseStartTime(value: string | null): number {
  if (!value) return 0;
  if (/^\d+s?$/.test(value)) return parseInt(value, 10);

  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!match) return 0;

  const [, hours = "0", minutes = "0", seconds = "0"] = match;
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

const youtubeProvider: VideoProvider = {
  name: "YouTube",
  resolve(url) {
    const host = normalizeHost(url);
    const segments = url.pathname.split("/").filter(Boolean);
    let id: string | null | undefined = null;

    if (host === "youtu.be") {
      id = segments[0];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const isIdInPath = ["embed", "shorts", "live", "v"].includes(segments[0]);
      id = isIdInPath ? segments[1] : url.searchParams.get("v");
    }

    if (!id || !VIDEO_ID_PATTERN.test(id)) return null;

    const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });
    const start = parseStartTime(url.searchParams.get("t") ?? url.searchParams.get("start"));
    if (start > 0) params.set("start", String(start));

    return {
      kind: "embed",
      provider: this.name,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${params}`,
      watchUrl: url.href,
      posterUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  },
};

const vimeoProvider: VideoProvider = {
  name: "Vimeo",
  resolve(url) {
    const host = normalizeHost(url);
    if (host !== "vimeo.com" && host !== "player.vimeo.com") return null;

    const segments = url.pathname.split("/").filter(Boolean);
    const idIndex = segments.findIndex((segment) => /^\d+$/.test(segment));
    if (idIndex === -1) return null;

    const params = new URLSearchParams({ autoplay: "1", title: "0", byline: "0", portrait: "0" });
    const privacyHash = url.searchParams.get("h") ?? segments[idIndex + 1];
    if (privacyHash && VIDEO_ID_PATTERN.test(privacyHash)) params.set("h", privacyHash);

    return {
      kind: "embed",
      provider: this.name,
      embedUrl: `https://player.vimeo.com/video/${segments[idIndex]}?${params}`,
      watchUrl: url.href,
    };
  },
};

const videoProviders: VideoProvider[] = [youtubeProvider, vimeoProvider];

function parseAbsoluteUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

/** Anything that no provider recognises is treated as a video file. */
export function resolveVideoSource(src: string): VideoSource {
  const url = parseAbsoluteUrl(src);

  if (url) {
    for (const provider of videoProviders) {
      const source = provider.resolve(url);
      if (source) return source;
    }
  }

  const extension = src.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";
  return { kind: "file", fileUrl: src, mimeType: FILE_MIME_TYPES[extension] };
}

export function formatVideoTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";

  const seconds = Math.floor(totalSeconds % 60);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const paddedSeconds = String(seconds).padStart(2, "0");

  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${paddedSeconds}`
    : `${minutes}:${paddedSeconds}`;
}
