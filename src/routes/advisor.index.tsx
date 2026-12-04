import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useId, useState } from "react";
import { PageTitle } from "../components/revalt/PageTitle";
import { calcEstimate } from "../lib/calc";
import { formatRupiah } from "../lib/format";
import {
  APPLICATIONS, CITIES, MONTHS_2027, PROJECT_TYPES, mentionsExterior, parseStory, type StoryFields,
} from "../lib/parse-story";

export const Route = createFileRoute("/advisor/")({
  head: () => ({
    meta: [
      { title: "Ceritakan proyekmu · Revalt" },
      { name: "description", content: "Hitung kebutuhan papan dari cerita proyekmu." },
      { property: "og:title", content: "Ceritakan proyekmu · Revalt" },
      { property: "og:description", content: "Hitung kebutuhan papan dari cerita proyekmu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Advisor,
});

type Key = keyof StoryFields;
const CHIPS: { key: Key; label: string; options?: readonly string[] }[] = [
  { key: "type", label: "Jenis proyek", options: PROJECT_TYPES },
  { key: "application", label: "Aplikasi", options: APPLICATIONS },
  { key: "area", label: "Luas" },
  { key: "city", label: "Kota", options: CITIES },
  { key: "month", label: "Butuh", options: MONTHS_2027 },
];

function display(key: Key, f: StoryFields): string | undefined {
  if (key === "area") return f.area ? `${f.area} m²` : undefined;
  return f[key] as string | undefined;
}

function Advisor() {
  const navigate = useNavigate();
  const storyId = useId();
  const [story, setStory] = useState("");
  const [fields, setFields] = useState<StoryFields | null>(null);
  const [editing, setEditing] = useState<Key | null>(null);
  const exterior = mentionsExterior(story);
  const ready = !!fields && (fields.area ?? 0) > 0 && !!fields.application;
  const est = ready ? calcEstimate(fields.area ?? 0) : null;

  const setField = (key: Key, value: string) => {
    setFields((f) => {
      const next: StoryFields = { ...(f ?? {}) };
      if (key === "area") {
        const n = Number(value);
        if (n > 0) next.area = n; else delete next.area;
      } else if (value) (next as Record<string, string>)[key] = value;
      else delete next[key];
      return next;
    });
  };

  const editChip = CHIPS.find((c) => c.key === editing);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <PageTitle>Ceritakan proyekmu</PageTitle>
        <p className="mt-1 text-body text-muted-foreground">
          Tulis seperti chat ke rekan kerja. Formulirnya kami isi, kamu tinggal cek.
        </p>
      </div>

      <label htmlFor={storyId} className="sr-only">Ceritakan proyekmu</label>
      <textarea
        id={storyId}
        rows={5}
        value={story}
        onChange={(e) => setStory(e.target.value)}
        placeholder="Contoh: partisi kamar mandi dan dapur ruko 3 lantai di Medan, sekitar 280 m², butuh Oktober."
        className="w-full resize-none rounded-2xl border-2 border-ink bg-card p-4 text-body text-ink placeholder:text-muted-foreground"
      />
      <button type="button" className="btn-secondary" onClick={() => { setFields(parseStory(story)); setEditing(null); }}>
        Isi otomatis
      </button>

      {exterior && (
        <p role="status" className="rounded-2xl border-2 border-ink bg-pale p-4 text-body text-ink">
          Dinding luar belum tersedia. Baru kami tawarkan setelah uji penuaan lolos.
        </p>
      )}

      {fields && (
        <section className="flex flex-col gap-3 rounded-3xl bg-card p-4 shadow-card">
          <div className="flex flex-wrap gap-2">
            {CHIPS.map((c) => {
              const v = display(c.key, fields);
              const open = editing === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-expanded={open}
                  onClick={() => setEditing(open ? null : c.key)}
                  className={`flex min-h-11 flex-col items-start rounded-2xl border-2 px-3 py-1.5 text-left transition-transform duration-150 active:scale-[0.97] ${v ? "border-ink bg-pale" : "border-dashed border-revalt bg-card"} ${open ? "ring-2 ring-lime" : ""}`}
                >
                  <span className="text-label text-muted-foreground">{c.label}</span>
                  <span className="text-label font-extrabold text-ink">{v ?? "Isi manual"}</span>
                </button>
              );
            })}
          </div>

          {editChip && (
            <div className="rounded-2xl bg-pale p-3">
              <label htmlFor={`edit-${editChip.key}`} className="text-label text-ink">{editChip.label}</label>
              {editChip.options ? (
                <select
                  id={`edit-${editChip.key}`}
                  value={(fields[editChip.key] as string | undefined) ?? ""}
                  onChange={(e) => setField(editChip.key, e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border-2 border-ink bg-card px-3 text-body text-ink"
                >
                  <option value="">Isi manual</option>
                  {editChip.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id={`edit-${editChip.key}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    value={fields.area ?? ""}
                    onChange={(e) => setField("area", e.target.value)}
                    className="h-11 w-full rounded-xl border-2 border-ink bg-card px-3 text-body text-ink"
                  />
                  <span className="text-body text-ink">m²</span>
                </div>
              )}
            </div>
          )}

          <p className="text-label text-muted-foreground">
            Formulir diisi dari ceritamu. Jumlah lembar dihitung dengan rumus.
          </p>
          {est && (
            <p className="text-label text-ink" aria-live="polite">
              {est.sheets} lembar · {formatRupiah(est.subtotal)} sebelum PPN
            </p>
          )}
        </section>
      )}

      <button
        type="button"
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!ready}
        onClick={() =>
          fields &&
          navigate({
            to: "/advisor/hasil",
            search: {
              area: fields.area ?? 0,
              app: fields.application ?? "",
              ...(fields.type ? { type: fields.type } : {}),
              ...(fields.city ? { city: fields.city } : {}),
              ...(fields.month ? { month: fields.month } : {}),
            },
          })
        }
      >
        Hitung kebutuhan
      </button>
    </div>
  );
}
