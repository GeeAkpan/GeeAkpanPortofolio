-- Faith events makes eight topics.
alter table public.speaking_requests drop constraint speaking_requests_topics_check;
alter table public.speaking_requests add constraint speaking_requests_topics_check check (cardinality(topics) <= 8);
