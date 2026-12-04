import { useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageTitle({ children, back = true }: { children: ReactNode; back?: boolean }) {
  const router = useRouter();
  return (
    <div className="flex items-center gap-2">
      {back && (
        <button type="button" aria-label="Kembali" onClick={() => router.history.back()} className="-ml-2 flex size-11 items-center justify-center rounded-full text-ink">
          <ChevronLeft className="size-6" strokeWidth={2} />
        </button>
      )}
      <h1 className="text-title text-ink">{children}</h1>
    </div>
  );
}
