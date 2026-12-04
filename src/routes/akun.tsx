import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/akun")({
  head: () => ({
    meta: [
      { title: "Akun · Revalt" },
      { name: "description", content: "Akun — prototipe Revalt." },
      { property: "og:title", content: "Akun · Revalt" },
      { property: "og:description", content: "Akun — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Akun,
});

function Akun() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <h1 className="text-title text-ink">Andi · Kontraktor fit-out</h1>
      <p className="text-body text-muted-foreground">Versi prototipe 0.1</p>
    </div>
  );
}
