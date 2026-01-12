-- Create a table for registrations
create table registrations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  company text,
  position text,
  email text not null,
  phone text,
  
  -- Add a constraint to ensure email is unique for a webinar (optional, but good practice)
  constraint registrations_email_key unique (email)
);

-- Set up Row Level Security (RLS)
-- For now, enable read access for everyone (public) so we can list them easily in the app without auth implementation
-- In a real app, you might restrict this to admins.
alter table registrations enable row level security;

create policy "Enable read access for all users" on registrations
  for select using (true);

create policy "Enable insert access for all users" on registrations
  for insert with check (true);
