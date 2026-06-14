create extension if not exists "pgcrypto";

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  company text,
  email text,
  phone text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  name text not null,
  description text not null default '',
  status text not null default 'diagnostico',
  created_at timestamptz not null default now(),
  constraint projects_status_check check (
    status in ('diagnostico', 'proposta', 'aprovado', 'em desenvolvimento', 'entregue')
  )
);

create table public.diagnostics (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  complexity_matrix jsonb not null default '{}'::jsonb,
  phase_hours jsonb not null default '{}'::jsonb,
  complexity_score integer not null default 0,
  complexity_level text not null default 'simples',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pricing_settings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  hourly_rate numeric(12,2) not null default 120,
  tax_percent numeric(5,2) not null default 8,
  risk_margin_percent numeric(5,2) not null default 15,
  profit_margin_percent numeric(5,2) not null default 25,
  ai_credits_cost numeric(12,2) not null default 80,
  domain_cost numeric(12,2) not null default 50,
  hosting_cost numeric(12,2) not null default 120,
  supabase_cost numeric(12,2) not null default 120,
  other_costs numeric(12,2) not null default 0,
  maintenance_basic_hours numeric(8,2) not null default 3,
  maintenance_standard_hours numeric(8,2) not null default 6,
  maintenance_premium_hours numeric(8,2) not null default 10,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id)
);

create table public.proposals (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  diagnostic_id uuid references public.diagnostics(id) on delete set null,
  complexity_score integer not null,
  complexity_level text not null,
  total_hours numeric(8,2) not null,
  minimum_price numeric(12,2) not null,
  recommended_price numeric(12,2) not null,
  safe_price numeric(12,2) not null,
  maintenance_basic numeric(12,2) not null,
  maintenance_standard numeric(12,2) not null,
  maintenance_premium numeric(12,2) not null,
  pdf_url text,
  created_at timestamptz not null default now()
);

alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.diagnostics enable row level security;
alter table public.pricing_settings enable row level security;
alter table public.proposals enable row level security;

create policy "Users manage own clients" on public.clients
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own projects" on public.projects
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own diagnostics" on public.diagnostics
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own pricing settings" on public.pricing_settings
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Users manage own proposals" on public.proposals
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
