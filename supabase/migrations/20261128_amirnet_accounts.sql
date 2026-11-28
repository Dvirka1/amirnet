-- Accounts + per-user progress for אמירנט 100.
-- Tables are closed (RLS, no policies, no grants); the browser only calls the functions below.
create extension if not exists pgcrypto with schema extensions;

create table public.am_users (
  username text primary key,
  pass_hash text not null,
  state jsonb not null default '{}'::jsonb,
  updated bigint not null default 0,
  created_at timestamptz not null default now()
);
create table public.am_sessions (
  token uuid primary key default gen_random_uuid(),
  username text not null references public.am_users(username) on delete cascade,
  created_at timestamptz not null default now()
);
create index am_sessions_username_idx on public.am_sessions(username);
alter table public.am_users enable row level security;
alter table public.am_sessions enable row level security;
revoke all on public.am_users, public.am_sessions from anon, authenticated;

create or replace function public.am_register(p_user text, p_pass text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare u text := lower(trim(p_user)); t uuid;
begin
  if u !~ '^[a-z0-9_.-]{3,30}$' then raise exception 'bad_username'; end if;
  if length(coalesce(p_pass,'')) < 6 then raise exception 'short_password'; end if;
  if exists (select 1 from am_users where username = u) then raise exception 'user_exists'; end if;
  insert into am_users(username, pass_hash) values (u, crypt(p_pass, gen_salt('bf', 10)));
  insert into am_sessions(username) values (u) returning token into t;
  return t;
end $$;

create or replace function public.am_login(p_user text, p_pass text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare u text := lower(trim(p_user)); h text; t uuid;
begin
  select pass_hash into h from am_users where username = u;
  if h is null or h <> crypt(coalesce(p_pass,''), h) then
    perform pg_sleep(0.5);
    raise exception 'bad_login';
  end if;
  insert into am_sessions(username) values (u) returning token into t;
  return t;
end $$;

create or replace function public.am_get(p_token uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r record;
begin
  select u.username, u.state, u.updated into r
  from am_sessions s join am_users u on u.username = s.username where s.token = p_token;
  if not found then raise exception 'bad_session'; end if;
  return jsonb_build_object('username', r.username, 'state', r.state, 'updated', r.updated);
end $$;

create or replace function public.am_put(p_token uuid, p_state jsonb, p_updated bigint)
returns bigint language plpgsql security definer set search_path = public as $$
declare u text; cur bigint;
begin
  select username into u from am_sessions where token = p_token;
  if u is null then raise exception 'bad_session'; end if;
  if octet_length(p_state::text) > 500000 then raise exception 'too_large'; end if;
  update am_users set state = p_state, updated = p_updated
    where username = u and updated <= p_updated
    returning updated into cur;
  if cur is null then select updated into cur from am_users where username = u; end if;
  return cur;
end $$;

create or replace function public.am_logout(p_token uuid)
returns void language sql security definer set search_path = public as $$
  delete from am_sessions where token = p_token;
$$;

revoke all on function public.am_register(text,text), public.am_login(text,text), public.am_get(uuid), public.am_put(uuid,jsonb,bigint), public.am_logout(uuid) from public;
grant execute on function public.am_register(text,text), public.am_login(text,text), public.am_get(uuid), public.am_put(uuid,jsonb,bigint), public.am_logout(uuid) to anon, authenticated;
