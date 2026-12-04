# Revalt prototype — foundation

The brief sets the rules for every prompt. This first step builds the shared foundation plus a home screen, so later prompts can add each screen in turn.

## What gets built
1. **Design system**: Revalt colors, fonts (Plus Jakarta Sans, Fraunces Italic), radii, shadow, lime focus ring, 13 px minimum text.
2. **App shell (390 px)**: mint background on a deep-green backdrop for wider screens, the "Prototipe desain · data contoh" chip, and the floating ink nav pill with four items plus a raised lime "Hitung" button.
3. **Shared pieces**: primary and secondary buttons, cards and tiles, die-cut stickers (PO DITERIMA, LUNAS, QC 4/4, SAMPEL, JEJAK, 12 MM, DP 50%), a counting number, an empty mascot slot, and a board visual (cement with fiber flecks).
4. **Sample data and formulas**: one typed module with projects, project_items, quotes, contacts, orders, payments, batches, qc_checks, using the exact values from the brief; formula functions with tests that check the figures from the brief (102 lembar, Rp31.135.500, and so on).
5. **Home (Beranda)**: greeting for Andi, the Ruko project card, and the order status for RVT-PO-0031. It uses only copy from the brief.
6. **Placeholder pages** for the remaining nav items, so the nav already works. Each shows only its title until its prompt arrives.

## Screens covered by later prompts
Material Advisor (Hitung) → Sampel & Penawaran → PO + DP 50% → Produksi & QC → Halaman Jejak → Pelunasan → Pesan ulang.

## Technical details
- Routes: `/` (Beranda), `/hitung`, `/pesanan`, `/jejak`, `/akun`. The nav and chip live in `__root.tsx`.
- Data: `src/lib/sample-data.ts` (types mirror the future tables); `src/lib/calc.ts` (sheets, weight, subtotal, ppn, total, DP, balance, fiber); `src/lib/format.ts` (Rupiah with dot separators, Indonesian short months). Tests in `src/test/calc.test.ts`.
- Motion: check package.json first; use `motion` (framer-motion) as the single library. Reduced motion means fades only, with no counting.
- Fonts load through a `<link>` in the root head; the Arial and Georgia fallbacks go in the `--font-*` tokens.
- No Supabase, no network calls. Icons come from lucide-react, used only for utility actions.
- AGENTS.md records: sample data stays in one module, formulas are pure functions, and one animation library is used.
