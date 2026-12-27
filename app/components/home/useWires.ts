import { useCallback, useEffect, useRef, type RefObject } from "react";

export interface Wire {
  id: string;
  from: string;
  to: string;
  group: string;
  colorIndex: number;
}

interface Point {
  x: number;
  y: number;
}

const MIN_TANGENT = 40;

export function pinId(direction: "in" | "out", name: string): string {
  return `${direction}:${name}`;
}

function wirePath(from: Point, to: Point): string {
  const tangent = Math.max(MIN_TANGENT, Math.abs(to.x - from.x) / 2);
  return `M${from.x},${from.y} C${from.x + tangent},${from.y} ${to.x - tangent},${to.y} ${to.x},${to.y}`;
}

/** Keeps SVG wires attached to the `data-pin-id` elements inside `containerRef`. */
export function useWires(containerRef: RefObject<HTMLElement | null>, wires: Wire[]) {
  const paths = useRef(new Map<string, SVGPathElement>());
  const frame = useRef(0);

  const setWireRef = useCallback(
    (id: string) => (element: SVGPathElement | null) => {
      if (element) paths.current.set(id, element);
      else paths.current.delete(id);
    },
    [],
  );

  const drawWires = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const origin = container.getBoundingClientRect();
    const pins = new Map<string, Point>();
    for (const pin of container.querySelectorAll<HTMLElement>("[data-pin-id]")) {
      const rect = pin.getBoundingClientRect();
      pins.set(pin.dataset.pinId ?? "", {
        x: rect.left + rect.width / 2 - origin.left,
        y: rect.top + rect.height / 2 - origin.top,
      });
    }

    for (const wire of wires) {
      const from = pins.get(wire.from);
      const to = pins.get(wire.to);
      if (from && to) paths.current.get(wire.id)?.setAttribute("d", wirePath(from, to));
    }
  }, [containerRef, wires]);

  const updateWires = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(drawWires);
  }, [drawWires]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    drawWires();
    const observer = new ResizeObserver(updateWires);
    observer.observe(container);
    for (const child of container.children) observer.observe(child);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [containerRef, drawWires, updateWires]);

  return { setWireRef, updateWires };
}
