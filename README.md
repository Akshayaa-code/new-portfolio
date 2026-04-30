## Lux Portfolio

Luxury-styled personal portfolio built with **Next.js + Tailwind + Supabase**.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Supabase setup (for CRUD + messages)

1. Create a Supabase project.
2. In Supabase, open **SQL Editor** and run the migration:
   - `supabase/migrations/001_init.sql`
3. Create an **admin user** (Authentication → Users) via email/password.
4. Add that user to the admin allow-list:

```sql
insert into public.admin_users (user_id) values ('<ADMIN_AUTH_USER_UUID>');
```

5. Copy `.env.local.example` → `.env.local` and fill:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

You can leave `SUPABASE_SERVICE_ROLE_KEY` empty unless you later want server-only admin actions.

## Deploy on Vercel

1. Push to GitHub.
2. Import the repo into Vercel.
3. Add the env vars from `.env.local` into Vercel Project Settings.
