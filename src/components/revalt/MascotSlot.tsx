/** Papan / Tandan mascots arrive later as PNGs. Until then, render nothing. */
export function MascotSlot({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  if (!src) return null;
  return <img src={src} alt={alt} className={className} />;
}
