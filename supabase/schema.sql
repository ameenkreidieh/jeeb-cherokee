-- Our Trip: grocery list table
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

create table if not exists public.groceries (
  id         uuid primary key default gen_random_uuid(),
  trip       text not null default 'main',
  name       text not null check (char_length(name) between 1 and 80),
  qty        text check (char_length(qty) <= 12),
  category   text not null default 'other',
  done       boolean not null default false,
  added_by   text check (char_length(added_by) <= 40),
  created_at timestamptz not null default now()
);

create index if not exists groceries_trip_idx on public.groceries (trip);

-- Deletes need the full old row so the app knows which item went away.
alter table public.groceries replica identity full;

-- Row Level Security: anyone who has the app link can read and edit the list.
-- (Simple on purpose for a family trip. See README for locking it down.)
alter table public.groceries enable row level security;

drop policy if exists "groceries read"   on public.groceries;
drop policy if exists "groceries insert" on public.groceries;
drop policy if exists "groceries update" on public.groceries;
drop policy if exists "groceries delete" on public.groceries;

create policy "groceries read"   on public.groceries for select using (true);
create policy "groceries insert" on public.groceries for insert with check (true);
create policy "groceries update" on public.groceries for update using (true) with check (true);
create policy "groceries delete" on public.groceries for delete using (true);

-- Turn on live updates for this table.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'groceries'
  ) then
    alter publication supabase_realtime add table public.groceries;
  end if;
end $$;
