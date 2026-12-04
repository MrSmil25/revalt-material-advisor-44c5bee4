import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/riwayat")({
  head: () => ({
    meta: [
      { title: "Riwayat · Revalt" },
      { name: "description", content: "Riwayat — prototipe Revalt." },
      { property: "og:title", content: "Riwayat · Revalt" },
      { property: "og:description", content: "Riwayat — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Riwayat</PageTitle>,
});
