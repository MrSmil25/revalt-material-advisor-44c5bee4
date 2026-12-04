import { createFileRoute } from "@tanstack/react-router";
import { toast, Toaster } from "sonner";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { batches, qc_checks, SAMPLE_JEJAK_LINK } from "../data/sample";
import { calcFromSheets } from "../lib/calc";
import { formatDecimal } from "../lib/format";

export const Route = createFileRoute("/jejak/RVT-B-0007")({
  head: () => ({
    meta: [
      { title: "Halaman Jejak · Revalt" },
      { name: "description", content: "Halaman Jejak batch RVT-B-0007 — prototipe Revalt." },
      { property: "og:title", content: "Halaman Jejak · Revalt" },
      { property: "og:description", content: "Halaman Jejak batch RVT-B-0007 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Jejak,
});

const SHEETS = 102;

function Jejak() {
  const batch = batches[0]!;
  const est = calcFromSheets(SHEETS);

  async function share() {
    try { await navigator.clipboard.writeText(SAMPLE_JEJAK_LINK); } catch { /* prototype */ }
    toast("Tautan contoh disalin");
  }

  return (
    <div className="flex flex-col gap-4">
      <Toaster position="top-center" />
      <div className="flex flex-col gap-1">
        <span className="self-start rounded-full border-2 border-ink bg-orange px-3 py-0.5 text-label font-extrabold text-ink">JEJAK</span>
        <PageTitle>Halaman Jejak</PageTitle>
        <p className="text-body text-ink/70">Batch {batch.id} · {SHEETS} lembar · data contoh</p>
      </div>

      <Reveal index={0}>
        <section className="flex flex-col gap-4 rounded-[24px] bg-deep p-5 shadow-card">
          {/* Placeholder outline of North Sumatra; replaced by the uploaded map later. */}
          <svg viewBox="0 0 200 140" className="h-36 w-full" role="img" aria-label="Peta sederhana Sumatera Utara (contoh)">
            <path d="M20 30 C45 12 80 18 105 28 C130 38 150 34 172 50 C185 62 180 82 165 96 C148 112 120 118 96 124 C72 128 50 118 38 100 C26 82 10 52 20 30 Z" fill="none" stroke="#E8F3EB" strokeOpacity="0.6" strokeWidth="2" />
            <path d="M48 52 L88 64 L120 78 L142 96" fill="none" stroke="#FF7A3D" strokeWidth="2" strokeDasharray="4 4" />
            {[[48, 52], [88, 64], [120, 78], [142, 96]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#FF7A3D" stroke="#0F2419" strokeWidth="2" />
            ))}
          </svg>
          <ol className="flex flex-col gap-3">
            {batch.route.map((stop, i) => (
              <li key={stop.label} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full border-2 border-ink bg-orange text-label font-extrabold text-ink">{i + 1}</span>
                <span className="min-w-0 text-body text-white">{stop.label}</span>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal index={1} className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-card">
          <p className="text-card-title text-ink">±{formatDecimal(est.fiberKg)} kg</p>
          <p className="text-label text-ink">serat sawit terolah</p>
          <span className="self-start rounded-full bg-pale px-2 py-0.5 text-label text-ink">estimasi</span>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-card">
          <p className="text-card-title text-ink">QC 4/4</p>
          <ul className="flex flex-col gap-1">
            {qc_checks.map((q) => <li key={q.id} className="text-label text-ink">✓ {q.title}</li>)}
          </ul>
        </div>
      </Reveal>

      <Reveal index={2} className="flex flex-col gap-3">
        <p className="rounded-2xl bg-pale p-4 text-body text-ink">Dokumen asal bahan untuk proyek hijau.</p>
        <button type="button" className="btn-primary" onClick={() => toast("Contoh: PDF dibuat di versi produksi")}>Unduh PDF</button>
        <button type="button" className="btn-secondary" onClick={share}>Bagikan tautan</button>
      </Reveal>
    </div>
  );
}
