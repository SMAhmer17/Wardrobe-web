-- Public guest order tracking: looks up exactly one order by id + email
-- together (never exposes the full order list, which stays admin-only via
-- the existing orders_select_authenticated RLS policy).
create or replace function public.track_order(p_order_id text, p_email text)
returns public.orders
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders;
begin
  select * into v_order
  from public.orders
  where id = p_order_id and lower(customer_email) = lower(p_email);

  return v_order;
end;
$$;

grant execute on function public.track_order to anon, authenticated;
