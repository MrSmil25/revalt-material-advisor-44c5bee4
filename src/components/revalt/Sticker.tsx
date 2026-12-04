import { motion, useReducedMotion } from "motion/react";

export type StickerLabel = "PO DITERIMA" | "LUNAS" | "QC 4/4" | "SAMPEL" | "JEJAK" | "12 MM" | "DP 50%";

/** Status-only die-cut sticker. Rotation clamped to ±6°. */
export function Sticker({ label, rotate = -4, className = "" }: { label: StickerLabel; rotate?: number; className?: string }) {
  const reduce = useReducedMotion();
  const r = Math.max(-6, Math.min(6, rotate));
  const orange = label === "JEJAK";
  return (
    <motion.span
      className={`inline-block rounded-full border-2 border-ink px-3 py-1 text-label font-extrabold text-ink ${orange ? "bg-orange" : "bg-lime"} ${className}`}
      style={{ boxShadow: "0 0 0 4px #fff, 0 6px 14px rgba(15,36,25,0.18)" }}
      // No scale in initial: it is server-rendered before reduced motion is known.
      initial={{ opacity: 0, rotate: r }}
      animate={reduce ? { opacity: 1, rotate: r } : { opacity: 1, scale: [1.4, 1], rotate: [r + 2, r] }}
      transition={{ duration: reduce ? 0.3 : 0.35, ease: "easeOut" }}
    >
      {label}
    </motion.span>
  );
}
