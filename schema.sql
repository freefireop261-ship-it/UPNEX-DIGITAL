-- UPNEX DIGITAL — database setup
-- Run this ONCE in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.

-- 1) Profiles (one row per user, created automatically on sign-up)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles: read own" on public.profiles;
create policy "Profiles: read own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "Profiles: insert own" on public.profiles;
create policy "Profiles: insert own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "Profiles: update own" on public.profiles;
create policy "Profiles: update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Create a profile automatically for every new user (email sign-up or Google)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2) Enrollments
--    status 'enrolled'  -> free course (Affiliate Marketing), active immediately
--    status 'requested' -> paid course, request saved; payment is completed with you on WhatsApp
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  status text not null default 'requested' check (status in ('enrolled', 'requested')),
  created_at timestamptz not null default now(),
  unique (user_id, course_slug)
);

alter table public.enrollments enable row level security;

drop policy if exists "Enrollments: read own" on public.enrollments;
create policy "Enrollments: read own" on public.enrollments
  for select using (auth.uid() = user_id);

-- Users can only self-activate the FREE course; paid courses can only be saved as 'requested'.
drop policy if exists "Enrollments: insert own" on public.enrollments;
create policy "Enrollments: insert own" on public.enrollments
  for insert with check (
    auth.uid() = user_id
    and (status = 'requested' or (status = 'enrolled' and course_slug = 'affiliate-marketing'))
  );

drop policy if exists "Enrollments: delete own" on public.enrollments;
create policy "Enrollments: delete own" on public.enrollments
  for delete using (auth.uid() = user_id);

create index if not exists enrollments_user_idx on public.enrollments (user_id);
