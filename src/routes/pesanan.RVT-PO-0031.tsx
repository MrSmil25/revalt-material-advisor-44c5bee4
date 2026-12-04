import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { Sticker } from "../components/revalt/Sticker";
import { ORDER_STEPS, orders, projects, qc_checks, tracker_sample } from "../data/sample";
import { calcEstimate } from "../lib/calc";
import { formatDate, formatRupiah } from "../lib/format";

export const Route = createFileRoute("/pesanan/RVT-PO-0031")({
  head: () => ({
    meta: [
      { title: "RVT-PO-0031 · Revalt" },
      { name: "description", content: "Lacak pesanan RVT-PO-0031 — prototipe Revalt." },
      { property: "og:title", content: "RVT-PO-0031 · Revalt" },
      { property: "og:description", content: "Lacak pesanan RVT-PO-0031 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OrderTracker,
});

function OrderTracker() {
  const order = orders[0]!;
  const est = calcEstimate(projects[0]!.area_m2);
  const startIdx = ORDER_STEPS.findIndex((s) => s.key === tracker_sample.current_step);
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [qcOpen, setQcOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const activeIdx = paid ? ORDER_STEPS.length : startIdx;

  function settle() {
    setBusy(true);
    timer.current = setTimeout(() => { setBusy(false); setPaid(true); }, 1200);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Pesanan {order.id}</PageTitle>
      <Reveal index={0}>
        <ol className="flex flex-col rounded-[24px] bg-white p-5 shadow-card">
          {ORDER_STEPS.map((step, i) => {
            const done = i < activeIdx;
            const active = i === activeIdx;
            const last = i === ORDER_STEPS.length - 1;
            return (
              <li key={step.key} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3">
                <div className="flex flex-col items-center">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-ink text-label ${done ? "bg-revalt text-white border-revalt" : active ? "bg-lime text-ink" : "bg-white text-ink"}`}>
                    {done ? <Check className="size-4" strokeWidth={3} aria-label="Selesai" /> : i + 1}
                  </span>
                  {!last && <span className={`w-0.5 flex-1 ${done ? "bg-revalt" : "bg-ink/15"}`} />}
                </div>
                <div className={`flex min-w-0 flex-col gap-2 ${last ? "" : "pb-5"}`}>
                  <p className="pt-1 text-body font-bold text-ink">
                    {step.label}
                    {active && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-label">Aktif</span>}
                  </p>

                  {step.key === "scheduled" && <p className="text-label text-ink/70">{tracker_sample.partner_factory}</p>}

                  {step.key === "qc" && (
                    <div className="flex flex-col gap-2">
                      <button type="button" aria-expanded={qcOpen} onClick={() => setQcOpen((o) => !o)} className="flex min-h-11 items-center gap-1 self-start text-label text-revalt">
                        {qc_checks.filter((q) => q.done).length}/4 titik QC selesai
                        <ChevronDown className={`size-4 transition-transform ${qcOpen ? "rotate-180" : ""}`} strokeWidth={2} />
                      </button>
                      {qcOpen && (
                        <ul className="flex flex-col gap-2">
                          {qc_checks.map((q) => (
                            <li key={q.id} className="rounded-[16px] bg-pale p-3">
                              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                                <p className="min-w-0 text-label text-ink">QC {q.point} {q.title}</p>
                                {q.checked_at && <p className="text-label text-revalt">✓ {formatDate(q.checked_at)}</p>}
                              </div>
                              <p className="text-label font-medium text-ink/70">{q.checks}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {step.key === "shipped" && (
                    <>
                      <p className="text-label text-ink/70">Dikirim {formatDate(tracker_sample.shipped_at)} · palet berlabel JEJAK</p>
                      <Link to="/jejak/RVT-B-0007" className="btn-secondary min-h-11 self-start px-4 text-label">Lihat Halaman Jejak</Link>
                    </>
                  )}

                  {step.key === "paid" && (
                    <>
                      <p className="text-label text-ink/70">Pelunasan 50% · {formatRupiah(est.balance)}</p>
                      {paid ? (
                        <Sticker label="LUNAS" rotate={4} className="self-start" />
                      ) : (
                        <button type="button" className="btn-primary self-stretch" onClick={settle} disabled={busy} aria-busy={busy}>
                          {busy ? "Memproses (simulasi)" : "Lunasi"}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </div>
  );
}
