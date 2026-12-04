import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { ProtoChip } from "./ProtoChip";

/** Fills the screen up to 480 px; wider shows a centered 390x844 phone frame. */
export function PhoneShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-deep min-[481px]:flex min-[481px]:items-center min-[481px]:justify-center min-[481px]:py-8">
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-mint min-[481px]:h-[844px] min-[481px]:w-[390px] min-[481px]:rounded-[48px] min-[481px]:border-[10px] min-[481px]:border-ink">
        <div className="flex h-11 shrink-0 items-center px-7 text-label font-extrabold text-ink" aria-hidden>9:41</div>
        <ProtoChip />
        <main className="flex-1 overflow-y-auto px-4 pb-32 pt-2">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
