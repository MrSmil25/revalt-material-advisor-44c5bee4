import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/revalt/Motion";
import { PageTitle } from "../components/revalt/PageTitle";
import { Sticker } from "../components/revalt/Sticker";
import { order_history } from "../data/sample";

export const Route = createFileRoute("/riwayat")({
  head: () => ({
    meta: [
      { title: "Riwayat · Revalt" },
      { name: "description", content: "Riwayat pesanan — prototipe Revalt." },
      { property: "og:title", content: "Riwayat · Revalt" },
      { property: "og:description", content: "Riwayat pesanan — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: History,
});

function History() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle>Riwayat</PageTitle>
      {order_history.map((o, i) => (
        <Reveal key={o.order_id} index={i}>
          <article className="flex flex-col gap-4 rounded-[24px] bg-white p-5 shadow-card">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <p className="min-w-0 text-body font-bold text-ink">{o.order_id} · {o.project_name}, {o.city} · {o.sheets} lembar</p>
              {o.paid && <Sticker label="LUNAS" rotate={i % 2 ? -4 : 4} />}
            </div>
            <Link
              to="/advisor/hasil"
              search={{ area: 280, app: o.application, type: o.project_type, city: o.city, reorder: o.order_id, qty: o.sheets }}
              className="btn-secondary"
            >
              Pesan ulang
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
