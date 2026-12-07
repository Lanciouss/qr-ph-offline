create table public.team_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'staff'))
);

create table public.team_recipients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  payload text not null unique,
  active boolean not null default true
);

create table public.team_qr_history (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  amount text not null,
  issuer text not null,
  recipient_id uuid not null references public.team_recipients(id),
  issued_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index team_qr_history_created_at on public.team_qr_history (created_at desc);

alter table public.team_members enable row level security;
alter table public.team_recipients enable row level security;
alter table public.team_qr_history enable row level security;

revoke all on public.team_members, public.team_recipients, public.team_qr_history from anon, authenticated;
grant select on public.team_members to service_role;
grant select, insert, update on public.team_recipients to service_role;
grant select, insert on public.team_qr_history to service_role;
