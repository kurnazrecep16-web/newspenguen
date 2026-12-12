drop index if exists public.news_items_loc_scope_idx;
alter table public.news_items
  drop column if exists loc_scope, drop column if exists loc_country, drop column if exists loc_provinces,
  drop column if exists loc_district, drop column if exists loc_source;
