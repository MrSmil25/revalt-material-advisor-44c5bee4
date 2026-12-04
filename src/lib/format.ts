const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function groupDots(n: number): string {
  return Math.abs(Math.trunc(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Rp28.050.000 — dot thousands, no decimals. */
export function formatRupiah(value: number): string {
  const r = Math.round(value);
  return `${r < 0 ? "-" : ""}Rp${groupDots(r)}`;
}

/** 4.375,8 — dot thousands, comma decimal. */
export function formatDecimal(value: number, decimals = 1): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [int = "0", frac] = fixed.split(".");
  const out = groupDots(Number(int)) + (frac ? `,${frac}` : "");
  return value < 0 ? `-${out}` : out;
}

/** "2027-08-12" → "12 Agu 2027" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d ?? ""} ${MONTHS[(m ?? 1) - 1] ?? ""} ${y ?? ""}`;
}
