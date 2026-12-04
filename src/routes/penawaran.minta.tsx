import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { projects } from "../data/sample";
import { calcEstimate } from "../lib/calc";

export const Route = createFileRoute("/penawaran/minta")({
  head: () => ({
    meta: [
      { title: "Minta penawaran tertulis · Revalt" },
      { name: "description", content: "Minta penawaran tertulis Revalt — prototipe." },
      { property: "og:title", content: "Minta penawaran tertulis · Revalt" },
      { property: "og:description", content: "Minta penawaran tertulis Revalt — prototipe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuoteRequestPage,
});

const ROLES = ["Pemilik", "Manajer proyek", "Pengadaan", "Arsitek"] as const;

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().min(1).max(150),
  role: z.enum(ROLES),
  contact: z.string().trim().min(5).max(255),
  consent: z.literal(true),
});

function QuoteRequestPage() {
  const navigate = useNavigate();
  const project = projects[0]!;
  const est = calcEstimate(project.area_m2);
  const city = project.location.split(",")[0];
  const [form, setForm] = useState({ name: "", company: "", role: "", contact: "", consent: false });
  const valid = schema.safeParse(form).success;
  const set = (k: keyof typeof form) => (v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (valid) navigate({ to: "/penawaran/RVT-Q-0142" });
  }

  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Minta penawaran tertulis</PageTitle>
      <Reveal index={0}>
        <div className="rounded-[16px] bg-deep p-4 text-body font-semibold text-white">
          {project.name}, {city} · {est.sheets} lembar
        </div>
      </Reveal>
      <Reveal index={1}>
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-[24px] bg-white p-5 shadow-card">
          <label className="flex flex-col gap-1.5 text-label text-ink">
            Nama
            <input className="field-input" maxLength={100} value={form.name} onChange={(e) => set("name")(e.target.value)} required />
          </label>
          <label className="flex flex-col gap-1.5 text-label text-ink">
            Perusahaan
            <input className="field-input" maxLength={150} value={form.company} onChange={(e) => set("company")(e.target.value)} required />
          </label>
          <label className="flex flex-col gap-1.5 text-label text-ink">
            Peran
            <select className="field-input" value={form.role} onChange={(e) => set("role")(e.target.value)} required>
              <option value="" disabled>Pilih peran</option>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-label text-ink">
            Kontak (WhatsApp atau email)
            <input className="field-input" maxLength={255} value={form.contact} onChange={(e) => set("contact")(e.target.value)} required />
          </label>
          <label className="flex min-h-11 items-start gap-3 text-body text-ink">
            <input type="checkbox" className="mt-0.5 size-6 shrink-0 accent-[#0B6734]" checked={form.consent} onChange={(e) => set("consent")(e.target.checked)} required />
            <span>Saya setuju data ini dipakai untuk menyiapkan penawaran (UU PDP).</span>
          </label>
          <button type="submit" className="btn-primary" disabled={!valid}>Kirim ke tim Revalt</button>
        </form>
      </Reveal>
    </div>
  );
}
