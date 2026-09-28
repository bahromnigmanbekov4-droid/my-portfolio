-- Run once in your Supabase project's SQL Editor.
create table if not exists public.feedback (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 60),
 role text not null default '' check (char_length(role) <= 80),
 message text not null check (char_length(message) between 10 and 1000),
 rating integer not null check (rating between 1 and 5),
 created_at timestamptz not null default now(),
 client_hash text not null,
 minute_bucket bigint not null,
 unique (client_hash, minute_bucket)
);
create index if not exists feedback_latest on public.feedback (created_at desc, id desc);
alter table public.feedback enable row level security;
revoke all on public.feedback from anon, authenticated;
grant select, insert, delete on public.feedback to service_role;
-- No public policies: only the server endpoint can read/write using its secret key.
-- Remove unwanted entries using the Supabase Table Editor.
