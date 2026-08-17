# TechNova Electronics Store

A full-stack e-commerce storefront: **React 19** + **Vite 8** + **Tailwind CSS v4** + **React Router 7** on the frontend, backed by a real **Supabase** project (Postgres + Auth + Row-Level Security).

## Tech Stack

- React 19, Vite 8, Tailwind CSS v4 (`@theme` tokens, no config file), React Router DOM 7
- Context API for state (Cart, Wishlist, Setup Builder, Theme, Toast, Auth)
- **Supabase** — Postgres database, Auth (email/password + password reset), Row-Level Security
- Lucide React icons, plain JavaScript

## Getting Started

```bash
npm install
```

Copy `.env.example` to `.env` — it's already filled in with this project's real Supabase credentials:

```bash
cp .env.example .env
```

Then run:

```bash
npm run dev
```

## Backend (Supabase)

**Project:** `technova-electronics-store` (ref `wtggjquqkefrdujybzpw`), org "TechNova Project", free tier.

### Schema
| Table | Purpose |
|---|---|
| `categories` | The 8 product categories |
| `products` | Full catalog — 40 seeded products |
| `profiles` | Extends `auth.users` — adds `role` (`customer`/`admin`) |
| `cart_items`, `wishlist_items` | Per-user, synced live when signed in |
| `orders`, `order_items` | Created at checkout |
| `reviews` | Product reviews (schema ready; UI still uses mock reviews — see Open Items) |
| `setups`, `setup_items` | Build Your Setup saved configurations |

Every table has Row-Level Security enabled: products/categories are publicly readable and admin-writable; everything else is scoped to `auth.uid()`, with admins able to read/manage everything via an `is_admin()` helper.

### Auth
Email/password via Supabase Auth. Signing up auto-creates a `profiles` row (via a DB trigger) with `role = 'customer'`.

### Making yourself an admin
There's no self-serve admin signup (intentionally). After you sign up normally in the app, promote your account by running this in the Supabase SQL editor (Project → SQL Editor):

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

Once promoted, sign out and back in — you'll see an **Admin Dashboard** link in the account menu, and `/admin` becomes accessible.

### Email confirmation
By default Supabase requires email confirmation before a new user can sign in. For local testing, you can turn this off in the dashboard: **Authentication → Providers → Email → "Confirm email"** toggle. With it off, `signUp` logs the user in immediately.

## Folder Structure

```
src/
├── components/   ui, layout, home, product, filters, compare, cart, wishlist, builder, auth
├── pages/        Home, Shop, ProductDetails, Compare, BuildYourSetup, Deals, Cart, Wishlist, Profile
│   ├── auth/      Login, Register, ForgotPassword, ResetPassword
│   └── admin/     AdminDashboard, AdminProducts, AdminProductForm, AdminOrders, AdminCategories, AdminCustomers, AdminMessages, AdminReports, AdminSettings
├── context/       CartContext, WishlistContext, SetupBuilderContext, ThemeContext, ToastContext, AuthContext
├── services/      supabaseClient.js + productsApi/cartApi/wishlistApi/ordersApi (all Supabase-backed)
├── hooks/         useDebounce, useMediaQuery, useCompareList, useAsyncData
├── layouts/       MainLayout (storefront), AdminLayout (admin section)
└── routes/        AppRoutes.jsx — route table + RequireAuth/RequireAdmin guards
```

`src/data/products.js` is no longer used by the app at runtime — it's kept only as a historical reference for the product copy that was seeded into Supabase.

## Features

- **Shop**: search, category/brand/price/rating filters, sort, pagination — all querying Supabase live
- **Product pages**: gallery, specs, reviews, related products
- **Compare**: up to 4 products side by side
- **Build Your Setup**: pick components per slot, save/load setups (persisted to Supabase when signed in)
- **Cart & Wishlist**: work as a guest (localStorage) or signed in (synced to Supabase — merges on login)
- **Real checkout**: places an order + order_items in Supabase, clears the cart
- **Auth**: sign up, sign in, forgot/reset password
- **Admin dashboard** (`/admin`, admin-only) — a completely separate shell (own sidebar/topbar, no storefront chrome):
  - **Dashboard**: revenue chart, order status breakdown, recent orders, best sellers, low-stock alerts — all real Supabase data
  - **Products**: full CRUD (image URL only, no upload)
  - **Orders**: real order list with customer/date/items/total/status, a details modal, and status updates — loading/empty/error states included
  - **Categories**: CRUD, blocked from deleting a category that still has products
  - **Customers**: order count/spend per customer, promote/demote admin access
  - **Messages**: manage `/contact` form submissions — read/unread, view, delete
  - **Reports**: date-range filtering (7d/30d/6mo/1yr), revenue chart, orders by status, top products, sales by category
  - **Settings**: store contact info (feeds the public Contact page) + admin's own password change
- Dark mode, toast notifications, fully responsive (320px+)

## Open Items / Known Limitations

- Product reviews shown on the product page are still generated mock text, not the `reviews` table — wire up `ProductReviews.jsx` to that table if you want real review submission.
- No image upload — the admin product form takes an image **URL** (paste a link or a `/images/products/...` path you've placed in `public/`).
- Coupon codes (`TECHNOVA10`, `SAVE15`, `WELCOME5`) are hardcoded client-side, not a database table.
