# Database Setup

Run these three files against a fresh Supabase project's SQL editor, **in this exact order**:

1. `schema.sql` — tables, relationships, indexes, functions, triggers
2. `policies.sql` — Row-Level Security policies (requires `schema.sql` to have run first, since it uses `public.is_admin()`)
3. `seed.sql` — the 8 categories, 40 demo products, and a default `store_settings` row

After running all three, sign up in the app once, then promote that account to admin:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

This exactly reproduces the live project used by this app (`technova-electronics-store`, ref `wtggjquqkefrdujybzpw`).
