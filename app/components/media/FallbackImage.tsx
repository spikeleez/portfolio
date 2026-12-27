import { useCallback, useState, type ReactNode } from "react";

interface FallbackImageProps {
  sources: string[];
  alt: string;
  className?: string;
  fallback?: ReactNode;
}

// YouTube answers a missing thumbnail with a valid 120px placeholder instead of an image error.
const PLACEHOLDER_WIDTH = 120;

/** Shows the first source that loads, then `fallback` when none does. */
export default function FallbackImage({ sources, alt, className, fallback = null }: FallbackImageProps) {
  const [index, setIndex] = useState(0);
  const src = sources[index];

  const skipIfBroken = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth <= PLACEHOLDER_WIDTH) setIndex((current) => current + 1);
  }, []);

  if (!src) return fallback;

  return (
    <img
      key={src}
      ref={skipIfBroken}
      src={src}
      alt={alt}
      className={className}
      onLoad={(event) => skipIfBroken(event.currentTarget)}
      onError={() => setIndex(index + 1)}
    />
  );
}
