-- Lux Portfolio schema + RLS
-- Run this in Supabase SQL Editor (once).

create extension if not exists pgcrypto;

-- Admin allow-list
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.admin_users au where au.user_id = auth.uid()
  );
$$;

-- Profile (single row)
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default '',
  title text not null default '',
  bio text not null default '',
  photo_url text,
  email text not null default '',
  github_url text,
  linkedin_url text,
  updated_at timestamptz not null default now()
);

-- Features
create table if not exists public.features (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  summary text not null,
  description text,
  tech text[] not null default '{}',
  repo_url text,
  live_url text,
  cover_image_url text,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  level int not null default 0,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- Resume (single row)
create table if not exists public.resume (
  id uuid primary key default gen_random_uuid(),
  pdf_url text,
  updated_at timestamptz not null default now()
);

-- Open to work (single row)
create table if not exists public.open_to_work (
  id uuid primary key default gen_random_uuid(),
  enabled boolean not null default true,
  note text,
  updated_at timestamptz not null default now()
);

-- Messages (visitor submissions)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read')),
  created_at timestamptz not null default now()
);

-- Helpful timestamp trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
begin
  if not exists (select 1 from pg_trigger where tgname = 'tr_profile_updated_at') then
    create trigger tr_profile_updated_at before update on public.profile
    for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'tr_features_updated_at') then
    create trigger tr_features_updated_at before update on public.features
    for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'tr_projects_updated_at') then
    create trigger tr_projects_updated_at before update on public.projects
    for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'tr_skills_updated_at') then
    create trigger tr_skills_updated_at before update on public.skills
    for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'tr_resume_updated_at') then
    create trigger tr_resume_updated_at before update on public.resume
    for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'tr_otw_updated_at') then
    create trigger tr_otw_updated_at before update on public.open_to_work
    for each row execute function public.set_updated_at();
  end if;
end $$;

-- Enable RLS
alter table public.admin_users enable row level security;
alter table public.profile enable row level security;
alter table public.features enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.resume enable row level security;
alter table public.open_to_work enable row level security;
alter table public.messages enable row level security;

-- Public read policies
create policy "public_read_profile" on public.profile for select
  using (true);
create policy "public_read_features" on public.features for select
  using (true);
create policy "public_read_projects" on public.projects for select
  using (true);
create policy "public_read_skills" on public.skills for select
  using (true);
create policy "public_read_resume" on public.resume for select
  using (true);
create policy "public_read_open_to_work" on public.open_to_work for select
  using (true);

-- Messages: anyone can insert; only admin can read/update/delete
create policy "public_insert_messages" on public.messages for insert
  with check (true);
create policy "admin_read_messages" on public.messages for select
  using (public.is_admin());
create policy "admin_update_messages" on public.messages for update
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_delete_messages" on public.messages for delete
  using (public.is_admin());

-- Admin policies for CRUD tables
create policy "admin_all_profile" on public.profile for all
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_all_features" on public.features for all
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_all_projects" on public.projects for all
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_all_skills" on public.skills for all
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_all_resume" on public.resume for all
  using (public.is_admin())
  with check (public.is_admin());
create policy "admin_all_open_to_work" on public.open_to_work for all
  using (public.is_admin())
  with check (public.is_admin());

-- Admin allow-list table is admin-only
create policy "admin_only_admin_users" on public.admin_users for all
  using (public.is_admin())
  with check (public.is_admin());

-- Storage buckets (create in dashboard if you prefer)
insert into storage.buckets (id, name, public)
values
  ('photos', 'photos', true),
  ('resume', 'resume', true),
  ('project-covers', 'project-covers', true)
on conflict (id) do nothing;

