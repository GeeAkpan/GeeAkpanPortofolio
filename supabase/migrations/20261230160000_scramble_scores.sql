-- The word scramble joins the leaderboard.
alter table public.game_scores drop constraint game_scores_game_check;
alter table public.game_scores add constraint game_scores_game_check check (game in ('shooting', 'arrow', 'basketball', 'darts', 'scramble'));
