-- Product detail pages (applied live 17 December 2026). Safe to re-run.
alter table public.site_products
  add column if not exists brand text,
  add column if not exists highlights text[] not null default '{}',
  add column if not exists cautions text;
-- Null price = price on request: the site shows "Ask for the price" instead of Add to cart.
alter table public.site_products alter column price_kobo drop not null;
