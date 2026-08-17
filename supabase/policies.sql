-- =====================================================================
-- TechNova Electronics Store — Row-Level Security Policies
-- Run AFTER schema.sql. Requires public.is_admin() to already exist.
-- =====================================================================

alter table public.categories enable row level security;
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.setups enable row level security;
alter table public.setup_items enable row level security;
alter table public.store_settings enable row level security;
alter table public.contact_messages enable row level security;

-- ---------- Categories: public read, admin write ----------
create policy "categories_public_read" on public.categories for select using (true);
create policy "categories_admin_write" on public.categories for all using (public.is_admin()) with check (public.is_admin());

-- ---------- Products: public read, admin write ----------
create policy "products_public_read" on public.products for select using (true);
create policy "products_admin_write" on public.products for insert with check (public.is_admin());
create policy "products_admin_update" on public.products for update using (public.is_admin());
create policy "products_admin_delete" on public.products for delete using (public.is_admin());

-- ---------- Profiles: user reads/updates own row; admin reads/updates all ----------
create policy "profiles_self_read" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles_self_update" on public.profiles for update using (auth.uid() = id);
create policy "profiles_admin_update" on public.profiles for update using (public.is_admin());

-- ---------- Cart: user manages own rows only ----------
create policy "cart_owner_all" on public.cart_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- Wishlist: user manages own rows only ----------
create policy "wishlist_owner_all" on public.wishlist_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- Orders: user reads/creates own; admin reads/updates all ----------
create policy "orders_owner_read" on public.orders for select using (auth.uid() = user_id or public.is_admin());
create policy "orders_owner_create" on public.orders for insert with check (auth.uid() = user_id);
create policy "orders_admin_update" on public.orders for update using (public.is_admin());

-- ---------- Order items: visible if you own the parent order, or you're admin ----------
create policy "order_items_owner_read" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));
create policy "order_items_owner_create" on public.order_items for insert
  with check (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

-- ---------- Reviews: public read, authenticated users write their own, admin can delete any ----------
create policy "reviews_public_read" on public.reviews for select using (true);
create policy "reviews_owner_insert" on public.reviews for insert with check (auth.uid() = user_id);
create policy "reviews_owner_update" on public.reviews for update using (auth.uid() = user_id);
create policy "reviews_delete" on public.reviews for delete using (auth.uid() = user_id or public.is_admin());

-- ---------- Setups: user manages own ----------
create policy "setups_owner_all" on public.setups for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "setup_items_owner_read" on public.setup_items for select
  using (exists (select 1 from public.setups s where s.id = setup_id and s.user_id = auth.uid()));
create policy "setup_items_owner_write" on public.setup_items for insert
  with check (exists (select 1 from public.setups s where s.id = setup_id and s.user_id = auth.uid()));
create policy "setup_items_owner_delete" on public.setup_items for delete
  using (exists (select 1 from public.setups s where s.id = setup_id and s.user_id = auth.uid()));

-- ---------- Store settings: public read, admin write ----------
create policy "store_settings_public_read" on public.store_settings for select using (true);
create policy "store_settings_admin_write" on public.store_settings for update using (public.is_admin()) with check (public.is_admin());

-- ---------- Contact messages: anyone can submit, only admins can read/update/delete ----------
create policy "contact_messages_public_insert" on public.contact_messages for insert with check (true);
create policy "contact_messages_admin_read" on public.contact_messages for select using (public.is_admin());
create policy "contact_messages_admin_update" on public.contact_messages for update using (public.is_admin()) with check (public.is_admin());
create policy "contact_messages_admin_delete" on public.contact_messages for delete using (public.is_admin());
