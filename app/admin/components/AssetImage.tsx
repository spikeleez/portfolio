import { useEffect, useState } from "react";
import { resolveAsset } from "~/lib/assets";
import { adminConfig } from "../config";

interface AssetImageProps {
  src: string;
  className?: string;
}

/** Falls back to the repository copy while a freshly saved file is not deployed yet. */
export default function AssetImage({ src, className }: AssetImageProps) {
  const [isMissing, setIsMissing] = useState(false);

  useEffect(() => setIsMissing(false), [src]);

  return (
    <img
      src={isMissing ? repositoryUrl(src) : resolveAsset(src)}
      alt=""
      loading="lazy"
      className={className}
      onError={() => setIsMissing(true)}
    />
  );
}

function repositoryUrl(src: string): string {
  if (/^(?:https?|blob):/.test(src)) return src;
  const { owner, repo, branch } = adminConfig;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/public/${src}`;
}
