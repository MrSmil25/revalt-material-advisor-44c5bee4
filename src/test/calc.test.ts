import { describe, expect, it } from "vitest";
import { calcEstimate, calcFromSheets } from "../lib/calc";
import { formatDate, formatDecimal, formatRupiah } from "../lib/format";

describe("Revalt estimate for 280 m²", () => {
  const e = calcEstimate(280);
  it("sheets", () => expect(e.sheets).toBe(102));
  it("weight target", () => expect(formatDecimal(e.weightKg)).toBe("4.375,8"));
  it("subtotal", () => expect(formatRupiah(e.subtotal)).toBe("Rp28.050.000"));
  it("ppn", () => expect(formatRupiah(e.ppn)).toBe("Rp3.085.500"));
  it("total", () => expect(formatRupiah(e.total)).toBe("Rp31.135.500"));
  it("down payment", () => expect(formatRupiah(e.downPayment)).toBe("Rp15.567.750"));
  it("balance", () => expect(formatRupiah(e.balance)).toBe("Rp15.567.750"));
  it("fiber", () => expect(formatDecimal(e.fiberKg)).toBe("1.111,8"));
});

describe("date format", () => {
  it("Indonesian short month", () => expect(formatDate("2027-08-12")).toBe("12 Agu 2027"));
});

import { runCalcSelfCheck } from "../lib/calc";
describe("calc self-check", () => {
  it("passes all five brief values", () => {
    const r = runCalcSelfCheck();
    console.log(JSON.stringify(r.results));
    expect(r.pass).toBe(true);
  });
});

describe("Reorder 60 lembar", () => {
  const e = calcFromSheets(60);
  it("subtotal", () => expect(formatRupiah(e.subtotal)).toBe("Rp16.500.000"));
  it("ppn", () => expect(formatRupiah(e.ppn)).toBe("Rp1.815.000"));
  it("total", () => expect(formatRupiah(e.total)).toBe("Rp18.315.000"));
});
