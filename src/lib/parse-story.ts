// Local rule-based parser for the Material Advisor. No network, no LLM.
export const PROJECT_TYPES = ["Ruko", "Rumah", "Kantor", "Kafe", "Hotel"] as const;
export const APPLICATIONS = ["Partisi basah", "Panel interior", "Lantai panel"] as const;
export const CITIES = ["Medan", "Pekanbaru", "Palembang", "Lainnya"] as const;
export const MONTHS_2027 = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"].map((m) => `${m} 2027`);

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type Application = (typeof APPLICATIONS)[number];
export type City = (typeof CITIES)[number];

export interface StoryFields {
  type?: ProjectType;
  application?: Application;
  area?: number;
  city?: City;
  month?: string;
}

const MONTH_PATTERNS: RegExp[] = [
  /\bjan(uari)?\b/, /\bfeb(ruari)?\b/, /\bmar(et)?\b/, /\bapr(il)?\b/, /\bmei\b/, /\bjuni?\b/,
  /\bjuli?\b/, /\bagu(stus)?\b|\bags\b/, /\bsep(tember)?\b/, /\bokt(ober)?\b/, /\bnov(ember)?\b/, /\bdes(ember)?\b/,
];

export function mentionsExterior(text: string): boolean {
  return /dinding luar|fasad|eksterior/i.test(text);
}

function parseArea(t: string): number | undefined {
  const m = t.match(/(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d+)?)\s*(?:m2|m²|meter persegi)/);
  if (!m?.[1]) return undefined;
  const raw = m[1];
  const n = /^\d{1,3}(\.\d{3})+$/.test(raw) ? Number(raw.replace(/\./g, "")) : Number(raw.replace(",", "."));
  return n > 0 ? n : undefined;
}

export function parseStory(text: string): StoryFields {
  const t = text.toLowerCase();
  const out: StoryFields = {};

  const type = PROJECT_TYPES.find((p) => new RegExp(`\\b${p.toLowerCase()}\\b`).test(t));
  if (type) out.type = type;

  // "3 lantai" is a storey count, not a floor-panel application.
  if (/partisi|kamar mandi|dapur|area basah|toilet/.test(t)) out.application = "Partisi basah";
  else if (/panel interior|dinding dalam|interior/.test(t)) out.application = "Panel interior";
  else if (/lantai panel|panel lantai|(?<!\d\s?)\blantai\b(?!\s*\d)/.test(t.replace(/\d+\s*lantai/g, ""))) out.application = "Lantai panel";

  const area = parseArea(t);
  if (area !== undefined) out.area = area;

  if (/\bmedan\b/.test(t)) out.city = "Medan";
  else if (/\bpekanbaru\b/.test(t)) out.city = "Pekanbaru";
  else if (/\bpalembang\b/.test(t)) out.city = "Palembang";
  else if (/\bdi\s+[a-z]+/.test(t)) out.city = "Lainnya";

  const mi = MONTH_PATTERNS.findIndex((re) => re.test(t));
  if (mi >= 0) out.month = MONTHS_2027[mi]!;

  return out;
}
