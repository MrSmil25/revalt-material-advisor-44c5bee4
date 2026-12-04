import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { toast, Toaster } from "sonner";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { projects, quotes } from "../data/sample";
import { calcEstimate, SHEET_PRICE } from "../lib/calc";
import { formatDate, formatRupiah } from "../lib/format";

export const Route = createFileRoute("/penawaran/RVT-Q-0142")({
  head: () => ({
    meta: [
      { title: "RVT-Q-0142 · Revalt" },
      { name: "description", content: "Penawaran tertulis RVT-Q-0142 — prototipe Revalt." },
      { property: "og:title", content: "RVT-Q-0142 · Revalt" },
      { property: "og:description", content: "Penawaran tertulis RVT-Q-0142 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuotePage,
});

function Line({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
      <span className={`min-w-0 text-ink ${bold ? "text-card-title" : "text-body"}`}>{label}</span>
      <span className={`text-right text-ink ${bold ? "text-card-title" : "text-body font-bold"}`}>{value}</span>
    </div>
  );
}

function QuotePage() {
  const quote = quotes[0]!;
  const est = calcEstimate(projects[0]!.area_m2);
  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Penawaran</PageTitle>
      <Reveal index={0}>
        <article className="relative rounded-[24px] bg-white shadow-card">
          <header className="flex flex-col gap-1 p-5">
            <p className="text-label text-revalt">Penawaran tertulis</p>
            <h2 className="text-title text-ink">{quote.id}</h2>
            <p className="text-label text-ink/70">Dibuat {formatDate(quote.created_at)} · berlaku sampai {formatDate(quote.valid_until)}</p>
          </header>
          <div className="relative h-6" aria-hidden="true">
            <span className="absolute top-0 -left-3 size-6 rounded-full bg-mint" />
            <span className="absolute top-0 -right-3 size-6 rounded-full bg-mint" />
            <span className="absolute top-1/2 right-5 left-5 border-t-2 border-dashed border-ink/25" />
          </div>
          <div className="flex flex-col gap-3 p-5">
            <Line label={`Papan Revalt 12 mm · ${est.sheets} lembar × ${formatRupiah(SHEET_PRICE)}`} value={formatRupiah(est.subtotal)} />
            <Line label="PPN" value={formatRupiah(est.ppn)} />
            <Line label="Ongkir · zona Sumatera Utara" value="Ditanggung Revalt" />
            <div className="border-t-2 border-ink pt-3">
              <Line label="Total" value={formatRupiah(est.total)} bold />
            </div>
            <ul className="mt-2 flex flex-col gap-1.5 rounded-[16px] bg-pale p-4 text-body text-ink">
              <li>Uang muka 50%: {formatRupiah(est.downPayment)} saat PO terbit</li>
              <li>Pelunasan 50%: {formatRupiah(est.balance)} setelah papan diterima</li>
              <li>Produksi dijadwalkan setelah uang muka masuk</li>
            </ul>
          </div>
        </article>
      </Reveal>
      <Reveal index={1} className="flex flex-col gap-3">
        <Link to="/po/RVT-PO-0031/bayar" className="btn-primary">Terbitkan PO</Link>
        <button type="button" className="btn-secondary" onClick={() => toast("Contoh: PDF dibuat di versi produksi")}>
          <Download className="size-5" strokeWidth={2} /> Unduh PDF
        </button>
      </Reveal>
      <Toaster position="top-center" />
    </div>
  );
}
