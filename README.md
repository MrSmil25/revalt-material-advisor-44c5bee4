# Revalt Material Advisor

REVALT APP: PERSISTENT BRIEF (applies to every prompt)



What this is

A clickable mobile prototype for Revalt, a startup that makes 12 mm cement boards with oil-palm empty-fruit-bunch fiber (12 x 1220 x 2440 mm, same size and installation as standard boards). Buyers are Indonesian contractors. The flow: describe a project, get a sheet estimate (Material Advisor), request a sample and a written quote, issue a PO with a 50% down payment, track production and 4 QC points, open the batch origin page (Halaman Jejak), pay the balance, reorder.



Status and scope

Prototype with sample data only: no backend, no auth, no real payment, no network or AI calls. Keep all sample data in one typed module whose shapes mirror the future tables: projects, project_items, quotes, contacts, orders, payments, batches, qc_checks. Do not add Supabase yet. Every screen shows a persistent chip "Prototipe desain · data contoh".



Language

UI copy in Indonesian, exactly as written in the prompts. Do not invent marketing copy, claims, testimonials, ratings or customer counts. Code and component names in English.



Calculations (formulas, never AI)

sheets = ceil(area_m2 / 2.977 * 1.08)

weight_kg = sheets * 42.9             (label "target")

subtotal = sheets * 275000            (label "sebelum PPN")

ppn = round(subtotal * 11/12 * 0.12)  (effective 11%)

total = subtotal + ppn

down_payment = total / 2; balance = total - down_payment

fiber_kg = sheets * 10.9              (label "estimasi")

Money: Indonesian Rupiah with dot thousands, no decimals (Rp28.050.000). Dates: Indonesian short month (12 Agu 2027).



Sample data (use exactly)

User: Andi · Kontraktor fit-out (fictional)

Project: Ruko 3 lantai · Medan, Sumatera Utara · Partisi basah kamar mandi & dapur · 280 m² · butuh Okt 2027

Result: 102 lembar · ±4.375,8 kg (target) · subtotal Rp28.050.000 · PPN Rp3.085.500 · total Rp31.135.500 · uang muka 50% Rp15.567.750 · pelunasan Rp15.567.750 · serat ±1.111,8 kg (estimasi)

Quote RVT-Q-0142 · dibuat 12 Agu 2027 · berlaku sampai 26 Agu 2027 · ongkir ditanggung Revalt (zona Sumatera Utara)

PO RVT-PO-0031 · batch RVT-B-0007

QC 1 Serat masuk: kadar air, kebersihan, ukuran

QC 2 Pencampuran: rasio serat : semen, aditif

QC 3 Setelah curing: dimensi, tebal, cacat permukaan

QC 4 Sebelum kirim: uji sampel per batch

Order steps: PO + uang muka 50% > Produksi dijadwalkan > QC 4 titik > Kirim + Halaman Jejak > Pelunasan

Origin route (generic names on purpose): Pabrik kelapa sawit · Sumatera Utara (contoh) > Olah serat Revalt > Pabrik mitra · Sumatera Utara (contoh) > Proyek · Medan



Visual language

Inspired by two playful Gen-Z app references (lime + dark, chunky white cards, floating dark pill nav with a raised center action, glossy 3D vinyl mascots, die-cut stickers). Adapt the language; do not copy their characters, logos or layouts. Playful wrapper, serious core: screens with money, PO and payment stay clean and calm.

Colors: ink #0F2419 (text, nav pill) · deep green #0A3B24 (dark cards, page backdrop) · Revalt green #0B6734 (secondary actions, icons, lines) · lime #C9F05C (primary actions, highlights; text on lime is always #0F2419) · mint #E8F3EB (app background) · pale mint #F5F9F6 (secondary cards) · white #FFFFFF (main cards) · palm-fruit orange #FF7A3D (origin only: origin pins, JEJAK tag; text on orange is #0F2419, never white) · cement #CFC8BA with fiber flecks #8A6A43 (board visuals).

Type: Plus Jakarta Sans 800 (numbers, titles), 600 (labels), 500 (body); Fraunces Italic 600 for at most one emotional word per screen. Load from Google Fonts with Arial and Georgia fallbacks. Scale at 390 px: hero number 44/48, screen title 26/32, card title 18/24, body 15/22, label 13/18. Nothing below 13 px.

Shapes: main cards radius 24, tiles 16, pills fully rounded; shadow 0 8px 24px rgba(15,36,25,0.08). Primary button: lime fill, ink text, 52 px tall, fully rounded, 2 px ink outline. Secondary button: white fill, 2 px ink outline. Bottom nav: floating #0F2419 pill, 64 px tall, 16 px above the bottom edge, four items plus a raised 64 px lime center button labelled "Hitung".

Stickers (status only: PO DITERIMA, LUNAS, QC 4/4, SAMPEL, JEJAK, 12 MM, DP 50%): die-cut look, 4 px white outline, 2 px ink stroke, rotated between -6 and 6 degrees.

Mascots: two original 3D mascots arrive later as transparent PNGs (Papan: smiling cement board with a lime hard hat; Tandan: fibrous palm bunch with orange cheeks). Until uploaded, render nothing in their slots: no grey boxes.

Icons: the project's existing icon library for utility actions only (back, close, chevron, share, download, check), 2 px stroke, ink.



Never show

Bank or e-wallet logos, competitor brand names, real company names, the words "lulus uji", boards on exterior walls, customer counts, testimonials, ratings, countdown timers or fake urgency.



Motion

One animation approach for the whole app; check installed dependencies before adding any. Button press 150 ms (scale 0.97). Card entrance 500 to 700 ms, gentle spring with at most 4% overshoot, 80 ms stagger. Numbers count up over 600 ms. Sticker slam: scale 1.4 to 1 with a 2 degree rotation settle in 350 ms. With prefers-reduced-motion: opacity fades only, numbers appear without counting.



Accessibility

Text contrast at least 4.5:1, touch targets at least 44 px, visible focus ring (2 px lime with 2 px ink offset), labelled inputs, full keyboard reach.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8c619e37-a0ff-4fe6-a33e-3b757180c4b5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
