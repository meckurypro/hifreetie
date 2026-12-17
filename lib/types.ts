export type Product = {
  id: string; slug: string; name: string; tagline: string; description: string; category: string;
  art: "leaf" | "capsule" | "tea" | "powder" | "flower"; image_url: string | null; size_label: string | null;
  ingredients: string | null; usage_notes: string | null; nafdac_number: string | null;
  brand: string | null; highlights: string[]; cautions: string | null;
  /** null = price on request */
  price_kobo: number | null; compare_at_kobo: number | null; stock: number | null;
  is_featured: boolean; display_order: number;
};
export type Service = {
  id: string; slug: string; name: string; division: string; summary: string; description: string;
  includes: string[]; duration_label: string | null; delivery_mode: "online" | "in_person" | "both";
  price_kobo: number | null; price_unit: string; display_order: number;
};
export type CartKind = "product" | "service";
