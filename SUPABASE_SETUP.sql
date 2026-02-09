-- SUPABASE SETUP (run in Supabase SQL editor)

-- 1) Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text unique,
  username text unique,
  interest text,
  created_at timestamptz default now(),
  last_seen timestamptz,
  role text default 'user'
);

alter table public.profiles enable row level security;

-- 2) Auto-create profile on sign up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, created_at)
  values (new.id, new.email, now())
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3) Policies
-- Users can read their own profile
create policy "profiles_read_own"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile (username/interest/last_seen)
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- Admin can read all profiles
create policy "profiles_read_admin"
  on public.profiles for select
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- Admin can update all profiles (optional)
create policy "profiles_update_admin"
  on public.profiles for update
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- 4) Enable realtime on profiles (manual in dashboard)
-- Go to Database -> Replication and enable table "profiles" for realtime.

-- 5) After you create your admin account, run:
-- update public.profiles set role = 'admin' where email = 'YOUR_EMAIL';