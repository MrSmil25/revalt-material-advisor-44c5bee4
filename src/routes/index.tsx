import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { MascotSlot } from "../components/revalt/MascotSlot";
import { Reveal } from "../components/revalt/Motion";
import { ORDER_STEPS, orders, projects } from "../data/sample";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beranda · Revalt" },
      { name: "description", content: "Hitung kebutuhan papan dari cerita proyekmu." },
      { property: "og:title", content: "Beranda · Revalt" },
      { property: "og:description", content: "Hitung kebutuhan papan dari cerita proyekmu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const order = orders[0]!;
  const project = projects[0]!;
  const current = ORDER_STEPS.findIndex((s) => s.key === order.current_step);

  return (
    <div className="flex flex-col gap-4">
      <Reveal index={0}>
        <h1 className="text-title text-ink">Halo, Andi</h1>
        <p className="text-body text-muted-foreground">
          Siap <span className="emo">hitung</span> proyek berikutnya?
        </p>
      </Reveal>

      <Reveal index={1}>
        <section className="relative flex min-h-[200px] rounded-3xl bg-deep p-5 shadow-card">
          <div className="flex w-[60%] flex-col justify-between gap-4">
            <h2 className="text-card-title text-white">Hitung kebutuhan papan dari cerita proyekmu</h2>
            <Link to="/advisor" className="btn-primary self-start px-5">Hitung proyek</Link>
          </div>
          <div className="w-[40%]">
            <MascotSlot alt="Papan" className="h-full w-full object-contain" />
          </div>
        </section>
      </Reveal>

      <Reveal index={2}>
        <section className="rounded-3xl bg-card p-5 shadow-card">
          <p className="text-label text-muted-foreground">
            {order.id} · {project.name}, Medan
          </p>
          <h2 className="mt-1 text-card-title text-ink">{ORDER_STEPS[current]?.label}</h2>
          <div
            className="mt-4 grid grid-cols-5 gap-1.5"
            role="progressbar"
            aria-label="Progres pesanan"
            aria-valuemin={1}
            aria-valuemax={5}
            aria-valuenow={current + 1}
            aria-valuetext={ORDER_STEPS[current]?.label}
          >
            {ORDER_STEPS.map((s, i) => (
              <span key={s.key} className={`h-2 rounded-full ${i < current ? "bg-revalt" : i === current ? "bg-lime ring-2 ring-ink" : "bg-border"}`} />
            ))}
          </div>
          <Link to="/pesanan/RVT-PO-0031" className="mt-4 inline-flex min-h-11 items-center gap-1 text-label font-extrabold text-revalt">
            Lacak pesanan <ChevronRight className="size-4" strokeWidth={2} aria-hidden />
          </Link>
        </section>
      </Reveal>

      <Reveal index={3} className="grid grid-cols-2 gap-3">
        <Link to="/riwayat" className="flex min-h-24 items-end rounded-2xl bg-card p-4 text-card-title text-ink shadow-card transition-transform duration-150 active:scale-[0.97]">
          Pesan ulang
        </Link>
        <Link to="/jejak/RVT-B-0007" className="flex min-h-24 items-end rounded-2xl bg-card p-4 text-card-title text-ink shadow-card transition-transform duration-150 active:scale-[0.97]">
          Halaman Jejak
        </Link>
      </Reveal>

      <Reveal index={4}>
        <p className="rounded-2xl bg-pale px-4 py-3 text-label text-ink">
          12 x 1.220 x 2.440 mm · cara pasang sama dengan papan pasaran
        </p>
      </Reveal>
    </div>
  );
}
