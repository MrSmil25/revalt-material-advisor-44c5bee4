import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { Sticker } from "../components/revalt/Sticker";

export const Route = createFileRoute("/sampel")({
  head: () => ({
    meta: [
      { title: "Minta papan sampel · Revalt" },
      { name: "description", content: "Minta papan sampel Revalt — prototipe." },
      { property: "og:title", content: "Minta papan sampel · Revalt" },
      { property: "og:description", content: "Minta papan sampel Revalt — prototipe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SamplePage,
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  address: z.string().trim().min(1).max(300),
});

function SamplePage() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [sent, setSent] = useState(false);
  const valid = schema.safeParse({ name, address }).success;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (valid) setSent(true);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Minta papan sampel</PageTitle>

      <Reveal index={0}>
        {sent ? (
          <div className="flex flex-col items-start gap-4 rounded-[24px] bg-white p-5 shadow-card">
            <Sticker label="SAMPEL" rotate={-4} />
            <p className="text-body text-ink">Permintaan tercatat. Tim Revalt menghubungimu untuk jadwal kirim.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4 rounded-[24px] bg-white p-5 shadow-card">
            <label className="flex flex-col gap-1.5 text-label text-ink">
              Nama penerima
              <input className="field-input" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className="flex flex-col gap-1.5 text-label text-ink">
              Alamat proyek
              <input className="field-input" value={address} maxLength={300} onChange={(e) => setAddress(e.target.value)} required />
            </label>
            <label className="flex flex-col gap-1.5 text-label text-ink">
              Jumlah sampel
              <input className="field-input" value={1} readOnly aria-readonly="true" />
            </label>
            <button type="submit" className="btn-primary" disabled={!valid}>Kirim permintaan sampel</button>
          </form>
        )}
      </Reveal>

      <Reveal index={1}>
        <div className="flex flex-col gap-2 rounded-[24px] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-card-title text-ink">Hasil uji lab</h2>
            <span className="shrink-0 rounded-full bg-pale px-3 py-1 text-label text-revalt">Fase 0</span>
          </div>
          <p className="text-body text-ink">Laporan uji dibagikan setelah uji Fase 0 selesai.</p>
        </div>
      </Reveal>

      <Reveal index={2}>
        <div className="flex flex-col gap-2 rounded-[24px] bg-pale p-5">
          <h2 className="text-card-title text-ink">Spesifikasi</h2>
          <ul className="flex flex-col gap-1 text-body text-ink">
            <li>12 x 1.220 x 2.440 mm</li>
            <li>Papan semen dengan serat tandan kosong sawit</li>
            <li>Pemakaian: partisi basah, panel interior, lantai panel</li>
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
