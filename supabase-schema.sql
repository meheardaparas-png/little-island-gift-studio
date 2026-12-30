create table if not exists public.gifts (
  id text primary key,
  payload jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.gifts enable row level security;
create policy "Public can read gifts by link" on public.gifts for select using (true);
create policy "Public can create gifts" on public.gifts for insert with check (true);
-- Storage: create a PUBLIC bucket named gift-photos in the Supabase dashboard.
-- Prototype-only policies; harden with Edge Functions/rate limits before public launch.
