# Around — Deploy (Vercel + Supabase)

Yes: frontend on **Vercel**, backend/data on **Supabase**.

The old stack (Express + MongoDB on a VPS with Nginx) is what made
`https://aroundworld.sofiadev.net` go down. Supabase does **not** host
Express apps; it replaces that backend with **Auth + Postgres + RLS**.
The React app talks to Supabase directly.

## 1. Create a Supabase project

1. Go to [https://supabase.com](https://supabase.com) → New project.
2. Open **SQL Editor** → New query.
3. Paste and run everything in `supabase/migrations/001_around_schema.sql`.
4. Open **Authentication → Providers → Email**.
5. Turn **Confirm email** OFF (same UX as the old JWT signup/login).
6. Copy from **Project Settings → API**:
   - Project URL → `VITE_SUPABASE_URL`
   - `anon` `public` key → `VITE_SUPABASE_ANON_KEY`

## 2. Local frontend

```bash
cd frontend
cp .env.example .env
# fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```

## 3. Deploy frontend on Vercel

1. Import this GitHub repo in [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Framework: Vite (auto-detected).
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy.

Optional: point your custom domain (`aroundworld.sofiadev.net`) to the
Vercel project in Domain settings.

## 4. CORS / Auth URL allow list

In Supabase → **Authentication → URL Configuration**:

- Site URL: your Vercel URL (or custom domain)
- Redirect URLs: same origin(s)

## Architecture

| Layer | Before | After |
| --- | --- | --- |
| Frontend | Vite/React on VPS/Nginx | Vite/React on Vercel |
| Auth | Express JWT + bcrypt | Supabase Auth |
| Database | MongoDB (local on VPS) | Supabase Postgres |
| API | Express on same VPS | Supabase client + RLS |

The `backend/` folder is the legacy Express API (kept for reference / local
Mongo experiments). Production no longer needs it.
