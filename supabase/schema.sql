create table if not exists public.inventory_state (
  id smallint primary key check (id = 1),
  data jsonb not null,
  revision bigint not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_editors (
  email text primary key
);

alter table public.inventory_state enable row level security;
alter table public.inventory_editors enable row level security;

grant select on public.inventory_state to anon, authenticated;
grant insert, update on public.inventory_state to authenticated;
grant select on public.inventory_editors to authenticated;

drop policy if exists "Anyone can view inventory" on public.inventory_state;
create policy "Anyone can view inventory"
  on public.inventory_state for select
  to anon, authenticated
  using (true);

drop policy if exists "Listed editors can create inventory" on public.inventory_state;
create policy "Listed editors can create inventory"
  on public.inventory_state for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.inventory_editors
      where lower(email) = lower(auth.jwt() ->> 'email')
    )
  );

drop policy if exists "Listed editors can update inventory" on public.inventory_state;
create policy "Listed editors can update inventory"
  on public.inventory_state for update
  to authenticated
  using (
    exists (
      select 1
      from public.inventory_editors
      where lower(email) = lower(auth.jwt() ->> 'email')
    )
  )
  with check (
    exists (
      select 1
      from public.inventory_editors
      where lower(email) = lower(auth.jwt() ->> 'email')
    )
  );

drop policy if exists "Users can check their own editor access" on public.inventory_editors;
create policy "Users can check their own editor access"
  on public.inventory_editors for select
  to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email'));
