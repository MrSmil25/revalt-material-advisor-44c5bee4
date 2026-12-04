import { describe, expect, it } from "vitest";
import { calcEstimate } from "../lib/calc";
import { mentionsExterior, parseStory } from "../lib/parse-story";

const SAMPLE = "Contoh: partisi kamar mandi dan dapur ruko 3 lantai di Medan, sekitar 280 m², butuh Oktober.";

describe("parseStory", () => {
  it("fills all five fields from the sample sentence", () => {
    expect(parseStory(SAMPLE)).toEqual({ type: "Ruko", application: "Partisi basah", area: 280, city: "Medan", month: "Okt 2027" });
  });
  it("sample gives 102 lembar", () => expect(calcEstimate(parseStory(SAMPLE).area ?? 0).sheets).toBe(102));
  it("140 m² gives 51 lembar and Rp14.025.000", () => {
    const e = calcEstimate(140);
    expect(e.sheets).toBe(51);
    expect(e.subtotal).toBe(14025000);
  });
  it("'3 lantai' alone is not floor panels", () => expect(parseStory("rumah 3 lantai 100 m2").application).toBeUndefined());
  it("detects exterior mentions", () => {
    expect(mentionsExterior("fasad kantor")).toBe(true);
    expect(mentionsExterior("partisi dapur")).toBe(false);
  });
});
