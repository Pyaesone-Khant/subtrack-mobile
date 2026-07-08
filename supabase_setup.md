# Supabase Users Table Setup

**DO NOT make the `auth.users` table public.** 

The `auth.users` table is managed by Supabase securely behind the scenes and contains highly sensitive information (like encrypted passwords and security tokens). Exposing it to the public schema is a massive security risk.

The standard way to handle user profiles in Supabase is to create a *new* table in your `public` schema (often called `users` or `profiles`) that has a 1-to-1 relationship with the secure `auth.users` table. 

## SQL Setup Script

Run the following SQL snippet in your **Supabase Dashboard -> SQL Editor** to create the `public.profiles` table and set up an automatic trigger to keep it synced whenever a new user signs up:

```sql
-- 1. Create a table for public profiles/users
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone default now(),
  username text unique,
  full_name text,
  avatar_url text
);

-- 2. Enable Row Level Security (RLS) so users can only edit their own data
alter table public.profiles enable row level security;

create policy "Public users are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- 3. Automate syncing! Create a trigger to automatically add a row to public.profiles every time a user signs up.
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### Why this architecture is used:
1. It creates the `public.profiles` table that your code (`supabase.from("users")`) queries.
2. The trigger (`handle_new_user`) guarantees that every time a user signs up using Supabase Auth, their ID and basic metadata are automatically copied into your new `public.profiles` table.
3. Your code works perfectly and securely fetches user profiles from `public.users` while leaving the core authentication data safely locked away in `auth.users`.

## Syncing Previous Data

If you already had users in your `auth.users` table before creating the trigger, you'll need to manually sync them to the new `public.users` table once.

Run this one-time backfill query in your SQL Editor:

```sql
insert into public.users (id, full_name, avatar_url)
select 
  id, 
  raw_user_meta_data->>'full_name', 
  raw_user_meta_data->>'avatar_url'
from auth.users
on conflict (id) do nothing;
```

This will safely copy over all existing users without throwing an error if they are already present.
