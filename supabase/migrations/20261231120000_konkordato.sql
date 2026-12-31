-- Risk sekmesi: TÜM sektörlerden konkordato ve iflas ilanları (kaynak: konkordato.web.tr, ilan.gov.tr resmî ilanlarından derlenir)
create table if not exists public.konkordato (
  id integer primary key, company text not null, kind text, category text, esas text, il text, sector text, court text,
  date date not null, url text not null, company_url text, created_at timestamptz default now(),
  src_type text default 'ilan', source text default 'konkordato.web.tr (ilan.gov.tr)'
);
create index if not exists konkordato_date_idx on public.konkordato (date desc);
alter table public.konkordato enable row level security;
drop policy if exists konkordato_read on public.konkordato;
create policy konkordato_read on public.konkordato for select to anon, authenticated using (true);
grant select on public.konkordato to anon, authenticated;
-- Günlük toplama (03:20 UTC): son 2 ay
-- select cron.schedule('collect-konkordato-daily', '20 3 * * *', $$select net.http_get('https://qpwkiauhazpyaywjderc.supabase.co/functions/v1/collect-konkordato?months=2', timeout_milliseconds:=150000)$$);
-- Mahkeme bilgisi tamamlama (her 10 dakika, eksik kalmayınca dış istek yapmaz):
-- select cron.schedule('enrich-konkordato', '*/10 * * * *', $$select net.http_get('https://qpwkiauhazpyaywjderc.supabase.co/functions/v1/enrich-konkordato?n=100', timeout_milliseconds:=140000)$$);
-- Haziran 2026 öncesi (kaynak arşivi yok) kayıtlar haber kaynaklı, negatif id ile elle eklendi (src_type = 'haber').
