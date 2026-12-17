import { publicClient } from "@/lib/supabase/public";
import type { Product, Service } from "@/lib/types";

const PRODUCT_COLS =
  "id,slug,name,tagline,description,category,art,image_url,size_label,ingredients,usage_notes,nafdac_number,brand,highlights,cautions,price_kobo,compare_at_kobo,stock,is_featured,display_order";
const SERVICE_COLS =
  "id,slug,name,division,summary,description,includes,duration_label,delivery_mode,price_kobo,price_unit,display_order";

export async function getProducts(): Promise<Product[]> {
  try {
    const db = publicClient();
    if (!db) return [];
    const { data, error } = await db.from("site_products").select(PRODUCT_COLS).order("display_order").order("name");
    if (error) throw error;
    return (data ?? []) as Product[];
  } catch (e) {
    console.error("getProducts failed", e);
    return [];
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const db = publicClient();
    if (!db) return null;
    const { data, error } = await db.from("site_products").select(PRODUCT_COLS).eq("slug", slug).maybeSingle();
    if (error) throw error;
    return (data as Product) ?? null;
  } catch (e) {
    console.error("getProduct failed", e);
    return null;
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const db = publicClient();
    if (!db) return [];
    const { data, error } = await db.from("site_services").select(SERVICE_COLS).order("display_order").order("name");
    if (error) throw error;
    return (data ?? []) as Service[];
  } catch (e) {
    console.error("getServices failed", e);
    return [];
  }
}

export async function getPublicSettings(): Promise<{ ordersOpen: boolean; deliveryFeeKobo: number }> {
  const fallback = { ordersOpen: true, deliveryFeeKobo: 0 };
  try {
    const db = publicClient();
    if (!db) return fallback;
    const { data, error } = await db.from("site_settings").select("key,value");
    if (error) throw error;
    const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
    return {
      ordersOpen: map.orders_open !== false,
      deliveryFeeKobo: Number(map.delivery_fee_kobo ?? 0) || 0,
    };
  } catch (e) {
    console.error("getPublicSettings failed", e);
    return fallback;
  }
}

/** Photos for the service cards and pages, keyed by division slug (plus "herbal"). Set in the admin console. */
export async function getServicePhotos(): Promise<Record<string, string>> {
  try {
    const db = publicClient();
    if (!db) return {};
    const { data, error } = await db.from("site_settings").select("value").eq("key", "service_photos").maybeSingle();
    if (error) throw error;
    return (data?.value as Record<string, string>) ?? {};
  } catch (e) {
    console.error("getServicePhotos failed", e);
    return {};
  }
}
