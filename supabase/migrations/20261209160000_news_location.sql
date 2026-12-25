-- COATNEWS konum alanları (2026-12-09)
-- Haberin proje sahası: kapsam, ülke, il(ler), ilçe ve etiketin kaynağı.
-- loc_source: tender_field (TED/ilan.gov.tr alanı) · ai (6 saatlik Claude görevi) · regex (toplayıcı metin eşleştirmesi) · manual (panel)
alter table public.news_items
  add column if not exists loc_scope text check (loc_scope in ('site', 'national', 'abroad')),
  add column if not exists loc_country text,
  add column if not exists loc_provinces text[],
  add column if not exists loc_district text,
  add column if not exists loc_source text check (loc_source in ('tender_field', 'ai', 'regex', 'manual'));
create index if not exists news_items_loc_scope_idx on public.news_items (loc_scope);
