import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { orders, projects, SAMPLE_VA_NUMBER } from "../data/sample";
import { calcEstimate } from "../lib/calc";
import { formatRupiah } from "../lib/format";

export const Route = createFileRoute("/po/RVT-PO-0031/bayar")({
  head: () => ({
    meta: [
      { title: "Bayar uang muka · Revalt" },
      { name: "description", content: "Bayar uang muka PO RVT-PO-0031 — prototipe Revalt." },
      { property: "og:title", content: "Bayar uang muka · Revalt" },
      { property: "og:description", content: "Bayar uang muka PO RVT-PO-0031 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PayDownPayment,
});

type Method = "va" | "transfer";

function PayDownPayment() {
  const navigate = useNavigate();
  const order = orders[0]!;
  const est = calcEstimate(projects[0]!.area_m2);
  const [method, setMethod] = useState<Method>("va");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try { await navigator.clipboard.writeText(SAMPLE_VA_NUMBER.replace(/ /g, "")); } catch { /* prototype */ }
    setCopied(true);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  function pay() {
    setBusy(true);
    timer.current = setTimeout(() => navigate({ to: "/po/RVT-PO-0031/sukses" }), 1200);
  }

  const methods: { key: Method; label: string }[] = [
    { key: "va", label: "Virtual account" },
    { key: "transfer", label: "Transfer bank" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Bayar uang muka</PageTitle>
      <Reveal index={0}>
        <div className="flex flex-col gap-1 rounded-[16px] bg-pale p-4">
          <p className="text-label text-ink">PO {order.id} · dari penawaran {order.quote_id}</p>
          <p className="text-body font-bold text-ink">Total {formatRupiah(est.total)}</p>
        </div>
      </Reveal>
      <Reveal index={1}>
        <div className="flex flex-col gap-1 rounded-[24px] bg-white p-5 shadow-card">
          <p className="text-label text-revalt">Uang muka 50%</p>
          <p className="text-hero text-ink">{formatRupiah(est.downPayment)}</p>
        </div>
      </Reveal>
      <Reveal index={2}>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-label text-ink">Metode pembayaran</legend>
          {methods.map((m) => {
            const on = method === m.key;
            return (
              <label key={m.key} className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-[16px] border-2 bg-white px-4 py-3 ${on ? "border-ink" : "border-transparent shadow-card"} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime`}>
                <input type="radio" name="method" value={m.key} checked={on} onChange={() => setMethod(m.key)} className="sr-only" />
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-ink ${on ? "bg-lime" : ""}`}>
                  {on && <span className="size-2.5 rounded-full bg-ink" />}
                </span>
                <span className="text-body font-bold text-ink">{m.label}</span>
              </label>
            );
          })}
        </fieldset>
      </Reveal>
      {method === "va" && (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[16px] bg-white p-4 shadow-card">
          <p className="min-w-0 text-body text-ink">Nomor VA contoh: <span className="font-bold">{SAMPLE_VA_NUMBER}</span></p>
          <button type="button" onClick={copy} aria-label="Salin nomor VA" className="flex size-11 items-center justify-center rounded-full border-2 border-ink text-ink">
            {copied ? <Check className="size-5" strokeWidth={2} /> : <Copy className="size-5" strokeWidth={2} />}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? "Disalin" : ""}</span>
        </div>
      )}
      <button type="button" className="btn-primary" onClick={pay} disabled={busy} aria-busy={busy}>
        {busy ? "Memproses (simulasi)" : "Bayar uang muka"}
      </button>
    </div>
  );
}
