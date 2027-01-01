create table public.speaking_requests (
  id uuid primary key default gen_random_uuid(),
  formats text[] not null check (cardinality(formats) between 1 and 6),
  topics text[] not null default '{}' check (cardinality(topics) <= 7),
  event text not null check (char_length(event) between 1 and 80),
  event_date date,
  place text not null check (char_length(place) between 1 and 80),
  size text not null default '' check (char_length(size) <= 20),
  budget text not null default '' check (char_length(budget) <= 60),
  about text not null default '' check (char_length(about) <= 1500),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  org text not null default '' check (char_length(org) <= 80),
  status text not null default 'new' check (status in ('new', 'accepted', 'declined')),
  ip_hash text,
  created_at timestamptz not null default now()
);
comment on table public.speaking_requests is 'Requests from geeakpan.co/speaking. Only the "speaking" edge function writes this. Change status to keep track of your answers.';
create index speaking_requests_recent on public.speaking_requests (created_at);
alter table public.speaking_requests enable row level security;
revoke all on public.speaking_requests from anon, authenticated;
grant select, insert, update, delete on public.speaking_requests to service_role;
