-- Phase 1: Core schema for murder mystery party management

-- Custom types
create type public.event_status as enum ('draft', 'published', 'archived');
create type public.theme_name as enum ('pirate', 'valentine', 'noir', 'masquerade', 'custom');
create type public.rsvp_status as enum ('pending', 'yes', 'no', 'maybe');

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Events
create table public.events (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text unique not null,
  description text,
  theme public.theme_name not null default 'noir',
  custom_theme_config jsonb,
  event_date timestamptz,
  location text,
  max_guests integer,
  status public.event_status not null default 'draft',
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index idx_events_host_id on public.events(host_id);
create index idx_events_slug on public.events(slug);
create index idx_events_status on public.events(status);

-- Guests (RSVPs)
create table public.guests (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  rsvp_status public.rsvp_status not null default 'pending',
  dietary_notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique(event_id, email)
);

create index idx_guests_event_id on public.guests(event_id);

-- Phase 2+ stubs
create table public.characters (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  guest_id uuid references public.guests(id) on delete set null,
  name text not null,
  description text,
  secret text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table public.clues (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  character_id uuid references public.characters(id) on delete set null,
  title text not null,
  content text,
  round integer not null default 1,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table public.votes (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  guest_id uuid not null references public.guests(id) on delete cascade,
  suspect_character_id uuid references public.characters(id) on delete set null,
  created_at timestamptz default now() not null,
  unique(event_id, guest_id)
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.guests enable row level security;
alter table public.characters enable row level security;
alter table public.clues enable row level security;
alter table public.votes enable row level security;

-- Profiles: users can read/update their own
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Events: hosts manage own events, published events are publicly readable
create policy "Hosts can manage own events"
  on public.events for all using (auth.uid() = host_id);

create policy "Published events are publicly readable"
  on public.events for select using (status = 'published');

-- Guests: hosts can view guests for their events
create policy "Hosts can manage guests for own events"
  on public.guests for all using (
    exists (
      select 1 from public.events
      where events.id = guests.event_id
      and events.host_id = auth.uid()
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.events
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.guests
  for each row execute function public.handle_updated_at();
