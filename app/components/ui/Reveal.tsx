import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, staggerVariants } from "~/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

const viewport = { once: true, amount: 0.15 } as const;

/** Reveals its content once, when it enters the viewport. */
export default function Reveal({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {children}
    </motion.div>
  );
}

/** Reveals its `RevealItem` children one after another. */
export function RevealGroup({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: RevealProps) {
  return (
    <motion.div className={className} variants={revealVariants}>
      {children}
    </motion.div>
  );
}
