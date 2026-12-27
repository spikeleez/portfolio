import type { PointerEvent, ReactNode } from "react";

interface TiltProps {
  children: ReactNode;
  className?: string;
}

const MAX_ANGLE = 7;

/** Leans its content towards the mouse, with a soft light following the pointer. */
export default function Tilt({ children, className = "" }: TiltProps) {
  const handlePointerMove = ({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) => {
    if (pointerType !== "mouse") return;

    const rect = currentTarget.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_ANGLE}deg`);
    currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_ANGLE}deg`);
    currentTarget.style.setProperty("--light-x", `${x * 100}%`);
    currentTarget.style.setProperty("--light-y", `${y * 100}%`);
  };

  const handlePointerLeave = ({ currentTarget }: PointerEvent<HTMLDivElement>) => {
    currentTarget.style.setProperty("--tilt-x", "0deg");
    currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div className={`tilt ${className}`} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <div className="tilt-surface">{children}</div>
    </div>
  );
}
