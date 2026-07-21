# Tripleten web_project_api_full

Aplicação full-stack (Around the U.S.) — cadastro, login, perfil, cartões, likes.

## Status do deploy

O site antigo em `https://aroundworld.sofiadev.net` saiu do ar porque o backend
rodava em um VPS (Express + MongoDB local + Nginx). Esse host não responde mais.

**Stack de produção atual (recomendado):**

- **Frontend:** React + Vite → **Vercel**
- **Backend:** Auth + Postgres + RLS → **Supabase**

Guia completo: [DEPLOY.md](./DEPLOY.md)

## Funcionalidades

- Cadastro e autenticação (Supabase Auth)
- Edição de perfil e avatar
- Adição e exclusão de cartões
- Curtidas
- Renderização condicional (lixeira só no dono do card)

## Tecnologias

**Produção**

- Frontend: React, React Router, Vite, `@supabase/supabase-js`
- Backend: Supabase (Auth + PostgreSQL + Row Level Security)

**Legado (`backend/`)** — Express + MongoDB + JWT (VPS). Mantido só como referência.

## Desenvolvimento local

```bash
# 1) Crie um projeto no Supabase e rode supabase/migrations/001_around_schema.sql
# 2) Frontend
cd frontend
cp .env.example .env   # preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```

## Deploy

1. Supabase: rode a migration SQL + desative “Confirm email” se quiser login imediato.
2. Vercel: importe o repo, Root Directory = `frontend`, configure as env vars.
3. Detalhes em [DEPLOY.md](./DEPLOY.md).
