-- eBayan on Supabase. Run once in the Supabase SQL editor.
-- Then: Authentication > Providers > Google (enable) and add your site URL under URL Configuration.

-- ---------- Personnel accounts ----------
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null default '',
  display_name text not null default '',
  position text not null default '',
  role text not null default 'staff' check (role in ('official','staff','personnel')),
  status text not null default 'suspended' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function is_active() returns boolean language sql security definer stable set search_path = public as
  $$ select exists (select 1 from profiles where id = auth.uid() and status = 'active') $$;
create function is_admin() returns boolean language sql security definer stable set search_path = public as
  $$ select exists (select 1 from profiles where id = auth.uid() and status = 'active' and role = 'official') $$;

-- First account to sign in becomes the active Barangay Secretary / administrator.
-- Everyone after that is created as "suspended" until an administrator activates them in Access Control.
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
declare is_first boolean;
begin
  select not exists (select 1 from profiles) into is_first;
  insert into profiles (id, email, display_name, position, role, status)
  values (
    new.id, coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, 'Barangay Personnel'), '@', 1)),
    case when is_first then 'Barangay Secretary / System Administrator' else 'Barangay Records Staff' end,
    case when is_first then 'official' else 'staff' end,
    case when is_first then 'active' else 'suspended' end
  );
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- Non-administrators can edit their own name/position but never their role or status.
create function protect_profile_fields() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then new.role := old.role; new.status := old.status; end if;
  return new;
end $$;
create trigger profiles_protect before update on profiles for each row execute function protect_profile_fields();

create function set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
create trigger profiles_touch before update on profiles for each row execute function set_updated_at();

-- ---------- Records (ids are text so sample data keeps readable ids) ----------
create table residents (
  id text primary key,
  archived boolean not null default false,
  resident_code text not null unique,
  first_name text not null, middle_name text not null default '', last_name text not null, full_name text not null,
  birth_date text not null, sex text not null, civil_status text not null,
  purok text not null, address text not null,
  contact_number text not null default '', occupation text not null default '',
  voter_status text not null, household_number text not null default '',
  status text not null default 'Active', notes text not null default '',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table transactions (
  id text primary key,
  archived boolean not null default false,
  transaction_code text not null unique,
  type text not null, date text not null, amount numeric not null check (amount >= 0),
  or_number text not null default '', payor_payee text not null,
  related_resident_id text not null default '', related_resident_name text not null default '',
  description text not null, status text not null default 'Recorded',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table certificates (
  id text primary key,
  archived boolean not null default false,
  certificate_code text not null unique,
  type text not null, issue_date text not null,
  related_resident_id text not null default '', related_resident_name text not null,
  purpose text not null default '', control_number text not null default '', issuing_official text not null default '',
  status text not null default 'Pending',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table complaints (
  id text primary key,
  archived boolean not null default false,
  complaint_code text not null unique,
  type text not null, incident_date text not null,
  complainant_name text not null, respondent_name text not null default '',
  related_resident_id text not null default '', location_purok text not null default '',
  description text not null, action_taken text not null default '',
  status text not null default 'Open',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table permits (
  id text primary key,
  archived boolean not null default false,
  permit_code text not null unique,
  type text not null, application_date text not null, expiry_date text not null default '',
  related_resident_id text not null default '', applicant_name text not null,
  business_or_project_name text not null default '', location_purok text not null default '',
  remarks text not null default '', status text not null default 'Pending',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table reports (
  id text primary key,
  report_code text not null, report_type text not null, title text not null,
  date_from text not null default '', date_to text not null default '',
  record_count integer not null default 0, summary_text text not null default '',
  created_by text not null, created_by_name text not null default '',
  created_at timestamptz not null default now()
);

-- Add archive support to databases created from an earlier schema.
alter table residents add column if not exists archived boolean not null default false;
alter table transactions add column if not exists archived boolean not null default false;
alter table certificates add column if not exists archived boolean not null default false;
alter table complaints add column if not exists archived boolean not null default false;
alter table permits add column if not exists archived boolean not null default false;
update certificates set control_number = certificate_code where coalesce(control_number, '') = '';
notify pgrst, 'reload schema';

-- ---------- Access control (row-level security) + live sync ----------
do $$ declare t text; begin
  foreach t in array array['residents','transactions','certificates','complaints','permits','reports'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "active read" on %I for select to authenticated using (is_active())', t);
    execute format('create policy "active insert" on %I for insert to authenticated with check (is_active() and created_by = auth.uid()::text)', t);
    execute format('create policy "admin delete" on %I for delete to authenticated using (is_admin())', t);
    execute format('alter publication supabase_realtime add table %I', t);
  end loop;
  foreach t in array array['residents','transactions','certificates','complaints','permits'] loop
    execute format('create policy "active update" on %I for update to authenticated using (is_active()) with check (is_active())', t);
    execute format('create trigger %I before update on %I for each row execute function set_updated_at()', t || '_touch', t);
  end loop;
end $$;

alter table profiles enable row level security;
create policy "read own or team" on profiles for select to authenticated using (id = auth.uid() or is_active());
create policy "update own or admin" on profiles for update to authenticated using (id = auth.uid() or is_admin()) with check (id = auth.uid() or is_admin());
alter publication supabase_realtime add table profiles;
