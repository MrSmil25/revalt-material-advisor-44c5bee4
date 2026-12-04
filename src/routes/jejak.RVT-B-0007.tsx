import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/jejak/RVT-B-0007")({
  head: () => ({
    meta: [
      { title: "Halaman Jejak · Revalt" },
      { name: "description", content: "Halaman Jejak — prototipe Revalt." },
      { property: "og:title", content: "Halaman Jejak · Revalt" },
      { property: "og:description", content: "Halaman Jejak — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Halaman Jejak</PageTitle>,
});
