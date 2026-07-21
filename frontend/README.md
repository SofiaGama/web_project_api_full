# Frontend — Around (Vite + React)

Production API is **Supabase** (not the old Express VPS).

## Setup

```bash
cp .env.example .env
# VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY from your Supabase project
npm install
npm run dev
```

Deploy: set Vercel Root Directory to `frontend`. See `/DEPLOY.md`.
