create table public.game_scores (
  id bigint generated always as identity primary key,
  game text not null check (game in ('shooting', 'arrow', 'basketball', 'darts')),
  name text not null check (char_length(name) between 2 and 16),
  score integer not null check (score between 1 and 999),
  round text not null unique,
  ip_hash text,
  created_at timestamptz not null default now()
);
comment on table public.game_scores is 'Leaderboard on geeakpan.co/games. Only the "scores" edge function reads or writes this. Delete a row to remove it from the leaderboard.';
create index game_scores_top on public.game_scores (game, score desc, created_at);
create index game_scores_ip on public.game_scores (ip_hash, created_at);
alter table public.game_scores enable row level security;
revoke all on public.game_scores from anon, authenticated;
grant select, insert, delete on public.game_scores to service_role;

-- Best score per name, highest first; whoever got there first wins a tie.
create function public.game_top(p_game text) returns table (place bigint, name text, score integer)
language sql stable security invoker set search_path = '' as $$
  select row_number() over (order by b.score desc, b.created_at), b.name, b.score
  from (
    select distinct on (lower(s.name)) s.name, s.score, s.created_at
    from public.game_scores s where s.game = p_game
    order by lower(s.name), s.score desc, s.created_at
  ) b
  order by 1;
$$;
revoke execute on function public.game_top(text) from public, anon, authenticated;
grant execute on function public.game_top(text) to service_role;
