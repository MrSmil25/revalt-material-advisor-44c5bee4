// All prototype sample data. Shapes mirror the future tables.
export interface Contact { id: string; name: string; role: string }
export interface Project {
  id: string; contact_id: string; name: string; location: string;
  application: string; area_m2: number; needed_by: string;
}
export interface ProjectItem { id: string; project_id: string; product: string; thickness_mm: number; size_mm: string; sheets: number }
export interface Quote {
  id: string; project_id: string; created_at: string; valid_until: string; shipping_note: string;
}
export type OrderStep = "po_dp" | "scheduled" | "qc" | "shipped" | "paid";
export interface Order { id: string; quote_id: string; batch_id: string; current_step: OrderStep }
export interface Payment { id: string; order_id: string; kind: "down_payment" | "balance"; status: "paid" | "pending" }
export interface Batch { id: string; order_id: string; route: { label: string; origin: boolean }[] }
export interface QcCheck { id: string; batch_id: string; point: 1 | 2 | 3 | 4; title: string; checks: string; done: boolean; checked_at?: string }

export const contacts: Contact[] = [{ id: "c1", name: "Andi", role: "Kontraktor fit-out" }];

export const projects: Project[] = [{
  id: "p1", contact_id: "c1", name: "Ruko 3 lantai", location: "Medan, Sumatera Utara",
  application: "Partisi basah kamar mandi & dapur", area_m2: 280, needed_by: "Okt 2027",
}];

export const project_items: ProjectItem[] = [{
  id: "pi1", project_id: "p1", product: "Papan semen serat tandan sawit", thickness_mm: 12, size_mm: "12 x 1220 x 2440 mm", sheets: 102,
}];

export const quotes: Quote[] = [{
  id: "RVT-Q-0142", project_id: "p1", created_at: "2027-08-12", valid_until: "2027-08-26",
  shipping_note: "ongkir ditanggung Revalt (zona Sumatera Utara)",
}];

export const ORDER_STEPS: { key: OrderStep; label: string }[] = [
  { key: "po_dp", label: "PO + uang muka 50%" },
  { key: "scheduled", label: "Produksi dijadwalkan" },
  { key: "qc", label: "QC 4 titik" },
  { key: "shipped", label: "Kirim + Halaman Jejak" },
  { key: "paid", label: "Pelunasan" },
];

export const orders: Order[] = [{ id: "RVT-PO-0031", quote_id: "RVT-Q-0142", batch_id: "RVT-B-0007", current_step: "scheduled" }];

export const payments: Payment[] = [
  { id: "pay1", order_id: "RVT-PO-0031", kind: "down_payment", status: "paid" },
  { id: "pay2", order_id: "RVT-PO-0031", kind: "balance", status: "pending" },
];

export const batches: Batch[] = [{
  id: "RVT-B-0007", order_id: "RVT-PO-0031",
  route: [
    { label: "Pabrik kelapa sawit · Sumatera Utara (contoh)", origin: true },
    { label: "Olah serat Revalt", origin: false },
    { label: "Pabrik mitra · Sumatera Utara (contoh)", origin: false },
    { label: "Proyek · Medan", origin: false },
  ],
}];

export const qc_checks: QcCheck[] = [
  { id: "qc1", batch_id: "RVT-B-0007", point: 1, title: "Serat masuk", checks: "kadar air, kebersihan, ukuran", done: true, checked_at: "2027-09-02" },
  { id: "qc2", batch_id: "RVT-B-0007", point: 2, title: "Pencampuran", checks: "rasio serat : semen, aditif", done: true, checked_at: "2027-09-06" },
  { id: "qc3", batch_id: "RVT-B-0007", point: 3, title: "Setelah curing", checks: "dimensi, tebal, cacat permukaan", done: true, checked_at: "2027-09-13" },
  { id: "qc4", batch_id: "RVT-B-0007", point: 4, title: "Sebelum kirim", checks: "uji sampel per batch", done: true, checked_at: "2027-09-16" },
];

/** Tracker screen sample state: steps 1–4 done, Pelunasan active. */
export const tracker_sample = {
  order_id: "RVT-PO-0031",
  current_step: "paid" as OrderStep,
  partner_factory: "Pabrik mitra · Sumatera Utara (contoh)",
  shipped_at: "2027-09-18",
};

export const SAMPLE_VA_NUMBER = "8808 0031 0000 0142";

/** Order history (sample). Mirrors orders joined with projects. */
export interface OrderHistoryItem { order_id: string; project_name: string; city: string; sheets: number; application: string; project_type: string; paid: boolean }
export const order_history: OrderHistoryItem[] = [
  { order_id: "RVT-PO-0031", project_name: "Ruko 3 lantai", city: "Medan", sheets: 102, application: "Partisi basah", project_type: "Ruko", paid: true },
  { order_id: "RVT-PO-0024", project_name: "Kafe", city: "Medan", sheets: 48, application: "Partisi basah", project_type: "Kafe", paid: true },
];

export const SAMPLE_JEJAK_LINK = "https://revalt.example/jejak/RVT-B-0007";
