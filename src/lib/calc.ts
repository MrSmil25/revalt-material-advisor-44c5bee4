// Pure formulas from the Revalt brief. Never AI.
export const SHEET_AREA_M2 = 2.977;
export const WASTE_FACTOR = 1.08;
export const SHEET_WEIGHT_KG = 42.9;
export const SHEET_PRICE = 275000;
export const FIBER_PER_SHEET_KG = 10.9;

export function calcSheets(areaM2: number): number {
  return Math.ceil((areaM2 / SHEET_AREA_M2) * WASTE_FACTOR);
}

export interface Estimate {
  sheets: number;
  weightKg: number;
  subtotal: number;
  ppn: number;
  total: number;
  downPayment: number;
  balance: number;
  fiberKg: number;
}

export function calcEstimate(areaM2: number): Estimate {
  return calcFromSheets(calcSheets(areaM2));
}

/** Same money/weight formulas for a fixed sheet count (reorder). */
export function calcFromSheets(sheets: number): Estimate {
  const subtotal = sheets * SHEET_PRICE;
  const ppn = Math.round(subtotal * (11 / 12) * 0.12);
  const total = subtotal + ppn;
  const downPayment = total / 2;
  return {
    sheets,
    weightKg: Math.round(sheets * SHEET_WEIGHT_KG * 10) / 10,
    subtotal,
    ppn,
    total,
    downPayment,
    balance: total - downPayment,
    fiberKg: Math.round(sheets * FIBER_PER_SHEET_KG * 10) / 10,
  };
}

/** Self-check against the brief's 280 m² sample. */
export function runCalcSelfCheck() {
  const e = calcEstimate(280);
  const expected = { sheets: 102, subtotal: 28050000, ppn: 3085500, total: 31135500, downPayment: 15567750 };
  const results = (Object.keys(expected) as (keyof typeof expected)[]).map((k) => ({
    key: k, expected: expected[k], actual: e[k], pass: e[k] === expected[k],
  }));
  return { pass: results.every((r) => r.pass), results };
}
