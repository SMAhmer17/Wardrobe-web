-- Lets admin pick which reviews appear in the homepage marketing section,
-- instead of that section being hardcoded copy.
alter table public.reviews
  add column featured boolean not null default false;

create index reviews_featured_idx on public.reviews (featured)
  where featured = true;
