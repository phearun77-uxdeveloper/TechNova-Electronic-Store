-- =====================================================================
-- TechNova Electronics Store — Database Schema
-- Run this first, then policies.sql, then seed.sql.
-- Recreates the exact structure of the live Supabase project.
-- =====================================================================

-- ---------- Categories ----------
create table public.categories (
  id text primary key,
  label text not null,
  icon text
);

-- ---------- Profiles (extends auth.users) ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- ---------- Products ----------
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category_id text not null references public.categories(id),
  brand text not null,
  price numeric(10,2) not null,
  old_price numeric(10,2),
  description text,
  specifications jsonb default '{}'::jsonb,
  image text,
  gallery jsonb default '[]'::jsonb,
  tags text[] default '{}',
  stock integer not null default 0,
  rating numeric(2,1) default 0,
  review_count integer default 0,
  is_new boolean default false,
  is_featured boolean default false,
  is_best_seller boolean default false,
  created_at timestamptz not null default now()
);

-- ---------- Cart items (per user) ----------
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ---------- Wishlist items (per user) ----------
create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ---------- Orders ----------
-- user_id references both auth.users AND public.profiles (added below) —
-- the second FK lets PostgREST embed customer info directly on orders,
-- since it can't auto-join through the auth schema.
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','paid','shipped','delivered','cancelled')),
  coupon_code text,
  subtotal numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  shipping numeric(10,2) not null default 0,
  tax numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);

-- Explicit second FK so PostgREST can embed `profiles` directly on `orders`
-- (e.g. `.select("*, customer:profiles!orders_user_id_profiles_fkey(email, full_name)")`).
alter table public.orders
  add constraint orders_user_id_profiles_fkey foreign key (user_id) references public.profiles(id) on delete cascade;

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  price numeric(10,2) not null,
  quantity integer not null check (quantity > 0)
);

-- ---------- Reviews ----------
-- Same story as orders: user_id references auth.users AND profiles.
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

alter table public.reviews
  add constraint reviews_user_id_profiles_fkey foreign key (user_id) references public.profiles(id) on delete cascade;

-- ---------- Build Your Setup — saved setups ----------
create table public.setups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My Custom Setup',
  total_price numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.setup_items (
  id uuid primary key default gen_random_uuid(),
  setup_id uuid not null references public.setups(id) on delete cascade,
  slot_id text not null,
  product_id uuid references public.products(id) on delete set null
);

-- ---------- Store settings (single row) ----------
-- Used by Admin Settings and the public Contact page.
create table public.store_settings (
  id boolean primary key default true check (id),
  store_name text not null default 'TechNova Electronics Store',
  support_email text not null default 'support@technova.dev',
  support_phone text not null default '+1 (555) 010-2026',
  address text not null default '128 Innovation Drive, San Francisco, CA 94103',
  updated_at timestamptz not null default now()
);

-- ---------- Contact form submissions ----------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Indexes ----------
create index idx_products_category on public.products(category_id);
create index idx_cart_user on public.cart_items(user_id);
create index idx_wishlist_user on public.wishlist_items(user_id);
create index idx_orders_user on public.orders(user_id);
create index idx_order_items_order on public.order_items(order_id);
create index idx_reviews_product on public.reviews(product_id);
create index idx_setups_user on public.setups(user_id);
create index idx_setup_items_setup on public.setup_items(setup_id);
create index idx_contact_messages_created on public.contact_messages(created_at desc);

-- =====================================================================
-- Functions & Triggers
-- =====================================================================

-- Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper: is the current user an admin? (used throughout policies.sql)
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer set search_path = public stable;
