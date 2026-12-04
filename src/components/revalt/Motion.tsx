import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const spring = { type: "spring" as const, duration: 0.6, bounce: 0.15 };

/** Card entrance: gentle spring (≤4% overshoot), 80 ms stagger by index. */
export function Reveal({ index = 0, children, className }: { index?: number; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0.3, delay: index * 0.08 } : { ...spring, delay: index * 0.08 }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up over 600 ms; shows the final value immediately with reduced motion. */
export function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (reduce) { setN(value); return; }
    const c = animate(0, value, { duration: 0.6, ease: "easeOut", onUpdate: setN });
    return () => c.stop();
  }, [value, reduce]);
  return <span>{format(n)}</span>;
}
