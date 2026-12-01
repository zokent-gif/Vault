-- Таблица с зашифрованными сейфами: одна строка на пользователя
create table if not exists public.vaults (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.vaults enable row level security;

create policy "own vault select" on public.vaults for select to authenticated
  using (auth.uid() = user_id);
create policy "own vault insert" on public.vaults for insert to authenticated
  with check (auth.uid() = user_id);
create policy "own vault update" on public.vaults for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own vault delete" on public.vaults for delete to authenticated
  using (auth.uid() = user_id);
