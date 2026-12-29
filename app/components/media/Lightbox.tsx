import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import { useMessages } from "~/lib/i18n/useLocale";

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex, title, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { media } = useMessages();
  const [index, setIndex] = useState(initialIndex);
  const hasMany = images.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog || !track) return;

    dialog.showModal();
    track.scrollLeft = initialIndex * track.clientWidth;
    return () => dialog.close();
  }, [initialIndex]);

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track || target < 0 || target >= images.length) return;
    const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: isMotionReduced ? "instant" : "smooth",
    });
  };

  const syncIndex = () => {
    const track = trackRef.current;
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(index + (event.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      data-theme="dark"
      aria-label={media.images(title)}
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-center gap-1 p-3">
        {hasMany && (
          <p className="px-2 tabular-nums text-ink-muted" aria-live="polite">
            {index + 1} / {images.length}
          </p>
        )}
        <div className="ml-auto flex gap-1">
          {hasMany && (
            <>
              <button
                type="button"
                className="icon-btn aria-disabled:opacity-35"
                aria-label={media.previousImage}
                aria-disabled={index === 0}
                onClick={() => goTo(index - 1)}
              >
                <Icon name="chevron-left" size={24} />
              </button>
              <button
                type="button"
                className="icon-btn aria-disabled:opacity-35"
                aria-label={media.nextImage}
                aria-disabled={index === images.length - 1}
                onClick={() => goTo(index + 1)}
              >
                <Icon name="chevron-right" size={24} />
              </button>
            </>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label={media.close}
            onClick={() => dialogRef.current?.close()}
          >
            <Icon name="close" size={24} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="lightbox-track" onScroll={syncIndex}>
        {images.map((image, slideIndex) => (
          <figure key={image.src} className="lightbox-slide" aria-hidden={slideIndex !== index}>
            <img src={resolveAsset(image.src)} alt={image.alt} />
            {image.caption && <figcaption className="text-ink-muted">{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </dialog>
  );
}
