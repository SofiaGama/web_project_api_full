-- Around the U.S. — Supabase schema (Postgres + Auth + RLS)
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

-- Profiles (app user data linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  name text not null default 'Jacques Cousteau'
    check (char_length(name) >= 2 and char_length(name) <= 30),
  about text not null default 'Explorador'
    check (char_length(about) >= 2 and char_length(about) <= 30),
  avatar text not null default
    'https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg',
  created_at timestamptz not null default now()
);

-- Place cards
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (char_length(name) >= 2 and char_length(name) <= 30),
  link text not null,
  owner uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists cards_created_at_idx on public.cards (created_at desc);
create index if not exists cards_owner_idx on public.cards (owner);

-- Likes junction table
create table if not exists public.card_likes (
  card_id uuid not null references public.cards (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (card_id, user_id)
);

-- Auto-create a profile when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, about, avatar)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', 'Jacques Cousteau'),
    coalesce(new.raw_user_meta_data->>'about', 'Explorador'),
    coalesce(
      new.raw_user_meta_data->>'avatar',
      'https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg'
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.cards enable row level security;
alter table public.card_likes enable row level security;

-- Profiles policies
drop policy if exists "Profiles are viewable by authenticated users" on public.profiles;
create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Cards policies
drop policy if exists "Cards are viewable by authenticated users" on public.cards;
create policy "Cards are viewable by authenticated users"
  on public.cards for select
  to authenticated
  using (true);

drop policy if exists "Users can create their own cards" on public.cards;
create policy "Users can create their own cards"
  on public.cards for insert
  to authenticated
  with check (auth.uid() = owner);

drop policy if exists "Users can delete their own cards" on public.cards;
create policy "Users can delete their own cards"
  on public.cards for delete
  to authenticated
  using (auth.uid() = owner);

-- Likes policies
drop policy if exists "Likes are viewable by authenticated users" on public.card_likes;
create policy "Likes are viewable by authenticated users"
  on public.card_likes for select
  to authenticated
  using (true);

drop policy if exists "Users can like cards" on public.card_likes;
create policy "Users can like cards"
  on public.card_likes for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can unlike cards" on public.card_likes;
create policy "Users can unlike cards"
  on public.card_likes for delete
  to authenticated
  using (auth.uid() = user_id);
