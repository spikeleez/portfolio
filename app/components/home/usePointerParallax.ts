import { useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, type RefObject } from "react";

interface ParallaxOffset {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const SPRING = { stiffness: 90, damping: 18, mass: 0.6 };

/** Pointer position over `areaRef`, from -1 to 1 on each axis, smoothed by a spring. */
export function usePointerParallax(areaRef: RefObject<HTMLElement | null>, isEnabled: boolean): ParallaxOffset {
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  useEffect(() => {
    const area = areaRef.current?.closest("section");
    if (!area || !isEnabled) return;

    const handleMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      x.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
      y.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const handleLeave = () => {
      x.set(0);
      y.set(0);
    };

    area.addEventListener("pointermove", handleMove);
    area.addEventListener("pointerleave", handleLeave);
    return () => {
      area.removeEventListener("pointermove", handleMove);
      area.removeEventListener("pointerleave", handleLeave);
    };
  }, [areaRef, isEnabled, x, y]);

  return { x, y };
}

export function useParallaxLayer({ x, y }: ParallaxOffset, depth: number): ParallaxOffset {
  return {
    x: useTransform(x, (value) => value * depth),
    y: useTransform(y, (value) => value * depth),
  };
}
