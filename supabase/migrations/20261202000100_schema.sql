-- =============================================================
-- CASA MOSCOU — Esquema do cardápio digital
-- Tabelas: categories, products
-- Segurança: RLS habilitado; leitura pública somente do cardápio.
-- =============================================================

create extension if not exists pgcrypto;

-- -------------------------------------------------------------
-- categories
-- -------------------------------------------------------------
create table if not exists public.categories (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name          text not null check (char_length(name) between 1 and 80),
  description   text check (char_length(description) <= 500),
  display_order integer not null default 0,
  created_at    timestamptz not null default now()
);

-- -------------------------------------------------------------
-- products
-- price NULL = preço ainda não informado ("Consultar preço").
-- -------------------------------------------------------------
create table if not exists public.products (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name          text not null check (char_length(name) between 1 and 120),
  description   text check (char_length(description) <= 1000),
  price         numeric(10,2) check (price is null or price > 0),
  category_id   uuid not null references public.categories(id) on delete restrict,
  image_url     text check (image_url is null or image_url ~ '^(https://|/)'),
  available     boolean not null default true,
  display_order integer not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_available_idx   on public.products(available);

-- -------------------------------------------------------------
-- Row Level Security
-- -------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.products   enable row level security;

-- Somente LEITURA pública (anon e authenticated). Nenhuma política de
-- insert/update/delete: escrita só pelo painel do Supabase ou service_role.
drop policy if exists "Cardápio: leitura pública de categorias" on public.categories;
create policy "Cardápio: leitura pública de categorias"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "Cardápio: leitura pública de produtos" on public.products;
create policy "Cardápio: leitura pública de produtos"
  on public.products for select
  to anon, authenticated
  using (true);

-- Privilégios mínimos: clientes públicos só podem fazer SELECT.
revoke all on public.categories from anon, authenticated;
revoke all on public.products   from anon, authenticated;
grant select on public.categories to anon, authenticated;
grant select on public.products   to anon, authenticated;
