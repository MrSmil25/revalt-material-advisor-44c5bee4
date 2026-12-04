import { createFileRoute, Link } from "@tanstack/react-router";
import { MascotSlot } from "../components/revalt/MascotSlot";
import { Reveal } from "../components/revalt/Motion";
import { Sticker } from "../components/revalt/Sticker";

export const Route = createFileRoute("/po/RVT-PO-0031/sukses")({
  head: () => ({
    meta: [
      { title: "Uang muka diterima · Revalt" },
      { name: "description", content: "Uang muka PO RVT-PO-0031 diterima — prototipe Revalt." },
      { property: "og:title", content: "Uang muka diterima · Revalt" },
      { property: "og:description", content: "Uang muka PO RVT-PO-0031 diterima — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PaySuccess,
});

function PaySuccess() {
  return (
    <div className="flex flex-col items-center gap-5 pt-6 text-center">
      <Sticker label="PO DITERIMA" rotate={-5} className="text-card-title px-5 py-2" />
      <div className="flex items-end justify-center gap-2">
        <MascotSlot alt="Papan merayakan" className="h-40 w-auto" />
        <MascotSlot alt="Tandan merayakan" className="h-36 w-auto" />
      </div>
      <Reveal index={1} className="flex flex-col gap-2">
        <h1 className="text-title text-ink">Uang muka diterima</h1>
        <p className="text-body text-ink">Produksi dijadwalkan. Kami kabari di setiap titik QC.</p>
      </Reveal>
      <Reveal index={2} className="flex w-full flex-col gap-3">
        <Link to="/pesanan/RVT-PO-0031" className="btn-primary">Lacak pesanan</Link>
        <Link to="/" className="btn-secondary">Ke beranda</Link>
      </Reveal>
    </div>
  );
}
