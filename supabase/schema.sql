-- Finfluence Network database schema
create extension if not exists pgcrypto;

create table if not exists public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  instagram_url text,
  youtube_url text,
  telegram_url text,
  niche text not null,
  instagram_followers bigint default 0,
  youtube_subscribers bigint default 0,
  telegram_members bigint default 0,
  audience_location text,
  languages text,
  collaboration_details text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references public.creator_applications(id) on delete set null,
  full_name text not null,
  niche text not null,
  profile_image text,
  instagram_url text,
  instagram_followers bigint default 0,
  youtube_url text,
  youtube_subscribers bigint default 0,
  telegram_url text,
  telegram_members bigint default 0,
  audience_location text,
  languages text,
  is_public boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brand_inquiries (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  website text,
  industry text not null,
  objective text not null,
  platform text,
  budget text,
  details text,
  status text not null default 'new' check (status in ('new','contacted','negotiation','proposal_sent','converted','closed','rejected')),
  internal_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand_name text not null,
  description text,
  objective text,
  platforms text[] default '{}',
  deliverables text,
  budget numeric(14,2),
  start_date date,
  end_date date,
  status text not null default 'planning' check (status in ('planning','active','paused','completed','cancelled')),
  results text,
  is_portfolio_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaign_creators (
  campaign_id uuid references public.campaigns(id) on delete cascade,
  creator_id uuid references public.creators(id) on delete cascade,
  deliverables text,
  primary key (campaign_id, creator_id)
);

create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id) on delete set null,
  title text not null,
  brand_name text,
  summary text,
  image_url text,
  verified_results text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'admin' check (role in ('admin','super_admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id uuid,
  details jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_creator_applications_status on public.creator_applications(status, created_at desc);
create index if not exists idx_brand_inquiries_status on public.brand_inquiries(status, created_at desc);
create index if not exists idx_creators_public on public.creators(is_public, is_active, niche);
create index if not exists idx_campaigns_status on public.campaigns(status, created_at desc);

alter table public.creator_applications enable row level security;
alter table public.creators enable row level security;
alter table public.brand_inquiries enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_creators enable row level security;
alter table public.portfolio enable row level security;
alter table public.contact_messages enable row level security;
alter table public.profiles enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.admin_activity_logs enable row level security;
alter table public.site_settings enable row level security;

create policy "Public read listed creators" on public.creators for select to anon, authenticated
using (is_public = true and is_active = true);
create policy "Public read published portfolio" on public.portfolio for select to anon, authenticated
using (is_published = true);
