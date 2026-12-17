# Hifreety Resources Ltd website

Next.js 15 (App Router) + Tailwind + Supabase + Paystack. Marketing site with a herbal-supplement shop and bookable services. No customer auth.

## Environment variables (Vercel > Project > Settings > Environment Variables)

| Name | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live URL, no trailing slash |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://nxscvlqlrbdyznfbbigh.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase > Project Settings > API Keys (secret, server only) |
| `PAYSTACK_SECRET_KEY` | Paystack > Settings > API Keys (secret, server only) |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` | Optional overrides |

## Paystack setup
Set the webhook URL in Paystack (Settings > API Keys & Webhooks) to `https://YOUR_DOMAIN/api/paystack/webhook`.

## Database
Tables are prefixed `site_` in the Hifreety Supabase project: `site_products`, `site_services`, `site_orders`, `site_order_items`, `site_inquiries`, `site_settings`. Edit products, services, prices and stock in the Supabase Table Editor. Upload product images to the public `site-media` bucket and paste the URL into `image_url`. Set `site_settings.orders_open` to `false` to pause checkout, and `delivery_fee_kobo` for a flat delivery fee.

Prices are stored in kobo (₦6,500 = 650000).

## Develop
```
npm install
cp .env.example .env.local
npm run dev
```

## Design
Deep emerald and gold, generous space, and one colour mood per line of work (`tone` in `lib/divisions.ts`). Headings are Cormorant Garamond, text is DM Sans (both self-hosted; DM Sans has no naira sign, so that character comes from Mulish). Base colours live in `tailwind.config.ts`.
The gold ribbon (`components/GoldRibbon.tsx`) is drawn from the logo's swoosh. Products without a photo show a line drawing (`components/ProductArt.tsx`); set `image_url` and the photo replaces it.

## Services
Each line of work has its own page at `/services/<slug>`. They are listed in `lib/divisions.ts`; a service in `site_services` appears on the page whose `db` value matches its `division`. Photos for the service cards and pages are set in the Hifreety admin console (Website, then Photos) and stored in `site_settings` under `service_photos`; without one, the artwork in `components/DivisionArt.tsx` shows. `/services/<service slug>` redirects to that service on its page.

## Adding a product
Use the Hifreety admin console: Website, then Products, then Add product. The page appears at `/shop/<slug>` within a minute or two. Photos uploaded there are stored in the Supabase `site-media` bucket; the first 14 products use files in `public/products`.
Do not write that a product treats, prevents or cures an illness: NAFDAC's Herbal Medicine and Related Products Advertisement Regulations 2021 do not allow it for listed diseases.
