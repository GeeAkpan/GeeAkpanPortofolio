create table public.calls (
  id uuid primary key default gen_random_uuid(),
  start_at timestamptz not null,
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  note text not null default '' check (char_length(note) <= 1000),
  services text[] not null default '{}' check (cardinality(services) <= 12),
  time_zone text not null default 'Africa/Lagos' check (char_length(time_zone) <= 60),
  status text not null default 'booked' check (status in ('booked', 'cancelled')),
  ip_hash text,
  created_at timestamptz not null default now()
);
comment on table public.calls is 'Calls booked on geeakpan.co/book. Only the "calls" edge function reads or writes this. The id doubles as the secret in the cancel link.';
-- Two people can never hold the same time.
create unique index calls_one_per_slot on public.calls (start_at) where status = 'booked';
create index calls_email on public.calls (lower(email), start_at);
create index calls_ip on public.calls (ip_hash, created_at);

create table public.call_blocks (
  id bigint generated always as identity primary key,
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  check (end_at > start_at)
);
comment on table public.call_blocks is 'Time off. Add a row and those times disappear from geeakpan.co/book.';

alter table public.calls enable row level security;
alter table public.call_blocks enable row level security;
revoke all on public.calls, public.call_blocks from anon, authenticated;

-- Open times: Monday to Saturday, 9am to 5pm Lagos time, every 30 minutes, from 2 hours ahead to 30 days ahead.
create function public.call_slots() returns setof timestamptz
language sql stable security invoker set search_path = '' as $$
  select s.at
  from generate_series((now() at time zone 'Africa/Lagos')::date::timestamp, ((now() at time zone 'Africa/Lagos')::date + 30)::timestamp, interval '1 day') as d(day)
  cross join generate_series(0, 15) as n(i)
  cross join lateral (select (d.day + interval '9 hours' + n.i * interval '30 minutes') at time zone 'Africa/Lagos' as at) s
  where extract(isodow from d.day) <= 6
    and s.at > now() + interval '2 hours'
    and not exists (select 1 from public.calls c where c.start_at = s.at and c.status = 'booked')
    and not exists (select 1 from public.call_blocks b where b.start_at < s.at + interval '30 minutes' and b.end_at > s.at)
  order by s.at;
$$;

create function public.book_call(p_start timestamptz, p_name text, p_email text, p_note text, p_services text[], p_time_zone text, p_ip_hash text)
returns public.calls
language plpgsql security invoker set search_path = '' as $$
declare r public.calls;
begin
  if (select count(*) from public.calls c where lower(c.email) = lower(p_email) and c.status = 'booked' and c.start_at > now()) >= 2
     or (select count(*) from public.calls c where c.ip_hash = p_ip_hash and c.created_at > now() - interval '1 day') >= 5 then
    raise exception 'limit';
  end if;
  if not exists (select 1 from public.call_slots() s(at) where s.at = p_start) then
    raise exception 'taken';
  end if;
  insert into public.calls (start_at, name, email, note, services, time_zone, ip_hash)
  values (p_start, p_name, p_email, p_note, p_services, p_time_zone, p_ip_hash) returning * into r;
  return r;
exception when unique_violation then
  raise exception 'taken';
end $$;

revoke execute on function public.call_slots() from public, anon, authenticated;
revoke execute on function public.book_call(timestamptz, text, text, text, text[], text, text) from public, anon, authenticated;
grant execute on function public.call_slots() to service_role;
grant execute on function public.book_call(timestamptz, text, text, text, text[], text, text) to service_role;
grant select, insert, update, delete on public.calls, public.call_blocks to service_role;
