-- The original reviews RLS policies covered select/insert/delete but never
-- granted update — needed for admin to toggle the `featured` flag.
create policy "reviews_update_authenticated" on public.reviews
  for update to authenticated using (true) with check (true);
