create table public.call_settings (
  id boolean primary key default true check (id),
  meet_link text check (meet_link ~ '^https://')
);
comment on table public.call_settings is 'One row. meet_link is the video room put in booking emails. Private: only the "calls" edge function reads it.';
alter table public.call_settings enable row level security;
revoke all on public.call_settings from anon, authenticated;
grant select on public.call_settings to service_role;
insert into public.call_settings (meet_link) values (null);
