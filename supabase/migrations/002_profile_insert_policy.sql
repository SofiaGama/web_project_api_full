-- Allow users to create their own profile if the signup trigger missed (e.g. SQL ran after first signup)
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);
