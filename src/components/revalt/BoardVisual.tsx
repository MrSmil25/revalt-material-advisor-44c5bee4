const FLECKS = [
  [12, 18, 14, -20], [30, 60, 10, 35], [55, 25, 16, 10], [72, 70, 12, -40], [85, 35, 9, 60],
  [20, 82, 13, 15], [45, 48, 8, -55], [65, 12, 11, 25], [90, 85, 10, -10], [38, 30, 7, 70],
] as const;

/** Cement board with palm-fiber flecks. */
export function BoardVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative overflow-hidden rounded-2xl border-2 border-ink bg-cement ${className}`}>
      {FLECKS.map(([x, y, w, r], i) => (
        <span key={i} className="absolute h-[2px] rounded-full bg-fleck" style={{ left: `${x}%`, top: `${y}%`, width: w, transform: `rotate(${r}deg)` }} />
      ))}
    </div>
  );
}
