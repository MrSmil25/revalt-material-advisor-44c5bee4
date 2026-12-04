import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MascotSlot } from "../components/revalt/MascotSlot";
import { CountUp, Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { calcEstimate, SHEET_AREA_M2, SHEET_WEIGHT_KG, WASTE_FACTOR } from "../lib/calc";
import { formatDecimal, formatRupiah } from "../lib/format";

interface HasilSearch { area: number; app: string; type?: string; city?: string; month?: string }

export const Route = createFileRoute("/advisor/hasil")({
  validateSearch: (s: Record<string, unknown>): HasilSearch => {
    const out: HasilSearch = { area: Number(s["area"]) > 0 ? Number(s["area"]) : 280, app: typeof s["app"] === "string" ? s["app"] : "Partisi basah" };
    if (typeof s["type"] === "string") out.type = s["type"];
    if (typeof s["city"] === "string") out.city = s["city"];
    if (typeof s["month"] === "string") out.month = s["month"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Hasil hitung · Revalt" },
      { name: "description", content: "Estimasi kebutuhan papan Revalt." },
      { property: "og:title", content: "Hasil hitung · Revalt" },
      { property: "og:description", content: "Estimasi kebutuhan papan Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Hasil,
});

function Hasil() {
  const { area, city } = Route.useSearch();
  const est = calcEstimate(area);
  const raw = (area / SHEET_AREA_M2) * WASTE_FACTOR;
  const [open, setOpen] = useState(false);
  const fmtArea = Number.isInteger(area) ? String(area) : formatDecimal(area);

  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Hasil</PageTitle>

      <Reveal index={0}>
        <section className="relative flex rounded-3xl bg-deep p-5 shadow-card">
          <div className="w-[60%]">
            <p className="text-hero text-lime"><CountUp value={est.sheets} format={(n) => Math.round(n).toString()} /></p>
            <p className="text-label text-white">lembar</p>
          </div>
          <div className="w-[40%]"><MascotSlot alt="Papan sedang berpikir" className="h-full w-full object-contain" /></div>
        </section>
      </Reveal>

      <Reveal index={1} className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-card p-4 shadow-card">
          <p className="text-card-title text-ink">±{formatDecimal(est.weightKg)} kg</p>
          <span className="mt-2 inline-block rounded-full bg-pale px-2 py-0.5 text-label text-ink">target</span>
        </div>
        <div className="rounded-2xl bg-card p-4 shadow-card">
          <p className="text-card-title text-ink">{formatRupiah(est.subtotal)}</p>
          <span className="mt-2 inline-block rounded-full bg-pale px-2 py-0.5 text-label text-ink">sebelum PPN</span>
        </div>
      </Reveal>

      {(city ?? "Medan") === "Medan" && (
        <Reveal index={2}>
          <p className="rounded-2xl bg-card px-4 py-3 text-body text-ink shadow-card">
            Zona kirim: Sumatera Utara · ongkir ditanggung Revalt
          </p>
        </Reveal>
      )}

      <Reveal index={3}>
        <div className="rounded-2xl bg-card shadow-card">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full items-center justify-between rounded-2xl px-4 py-3 text-label font-extrabold text-ink">
            Lihat rumus
            <ChevronDown className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={2} aria-hidden />
          </button>
          {open && (
            <div className="flex flex-col gap-1 px-4 pb-4 text-body text-ink">
              <p>{fmtArea} m² ÷ {formatDecimal(SHEET_AREA_M2, 3)} m² per lembar × {formatDecimal(WASTE_FACTOR, 2)} = {formatDecimal(raw)}, dibulatkan {est.sheets} lembar</p>
              <p>Berat target {formatDecimal(SHEET_WEIGHT_KG)} kg per lembar</p>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal index={4} className="flex flex-col gap-3">
        <p className="rounded-2xl bg-pale p-4 text-body text-ink">
          Produksi dijadwalkan setelah PO dan uang muka 50%. Harga final ada di penawaran tertulis.
        </p>
        <p className="text-label text-muted-foreground">Harga di rentang papan semen 12 mm merek mapan.</p>
        <Link to="/penawaran/minta" className="btn-primary">Minta penawaran</Link>
        <Link to="/sampel" className="btn-secondary">Minta sampel dulu</Link>
      </Reveal>
    </div>
  );
}
