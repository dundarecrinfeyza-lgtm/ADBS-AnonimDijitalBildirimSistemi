create table if not exists bildirimler (
  id                   uuid primary key,
  takma_ad             text not null check (char_length(takma_ad) between 3 and 20),
  kod_ozeti            text not null,              -- erişim kodunun SHA-256 özeti
  sinif                text,                       -- sınıf DÜZEYİ; şube tutulmaz
  cinsiyet             text,
  rol                  text,                       -- yaşayan / tanık / ikisi
  turler               text[] not null,
  yerler               text[],
  kimler               text[],
  siklik               text,
  sure                 text,
  etkiler              text[],
  bildirdi_mi          text,
  bildirmeme_nedenleri text[],
  bildirim_sonucu      text,
  aciklama             text check (aciklama is null or char_length(aciklama) <= 1500),
  acil                 boolean not null default false,
  degerlendirme        jsonb,
  gun                  date not null,              -- yalnızca gün; saat tutulmaz
  zaman_dilimi         text not null,              -- sabah / öğle arası / ders sonrası
  durum                text not null default 'yeni',
  yanit                text
);

create index if not exists bildirimler_kod_ozeti_idx on bildirimler (kod_ozeti);
create index if not exists bildirimler_acil_idx      on bildirimler (acil, gun desc);

alter table bildirimler enable row level security;

create policy "anonim ekleme"
  on bildirimler for insert
  to anon
  with check (true);

create policy "rehberlik okuma"
  on bildirimler for select
  to authenticated
  using (true);

create policy "rehberlik yanitlama"
  on bildirimler for update
  to authenticated
  using (true)
  with check (true);

create policy "rehberlik silme"
  on bildirimler for delete
  to authenticated
  using (true);

create or replace function bildirim_sorgula(p_kod_ozeti text)
returns table (takma_ad text, gun date, durum text, yanit text)
language sql
security definer
set search_path = public
as $$
  select b.takma_ad, b.gun, b.durum, b.yanit
  from bildirimler b
  where b.kod_ozeti = p_kod_ozeti;
$$;

revoke all on function bildirim_sorgula(text) from public;
grant execute on function bildirim_sorgula(text) to anon;
