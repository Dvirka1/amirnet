-- Private word lists. The list itself lives encrypted in lists/<id>.enc;
-- words = {"file": "...", "key": "<base64 AES-GCM key>", "count": n} is returned only to granted users.
create table public.am_wordlists (
  id text primary key,
  title text not null,
  words jsonb not null,
  created_at timestamptz not null default now()
);
create table public.am_wordlist_access (
  list_id text not null references public.am_wordlists(id) on delete cascade,
  username text not null references public.am_users(username) on delete cascade,
  primary key (list_id, username)
);
alter table public.am_wordlists enable row level security;
alter table public.am_wordlist_access enable row level security;
revoke all on public.am_wordlists, public.am_wordlist_access from anon, authenticated;

create or replace function public.am_my_wordlists(p_token uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text;
begin
  select username into u from am_sessions where token = p_token;
  if u is null then raise exception 'bad_session'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', l.id, 'title', l.title, 'words', l.words))
    from am_wordlists l join am_wordlist_access a on a.list_id = l.id where a.username = u), '[]'::jsonb);
end $$;
revoke all on function public.am_my_wordlists(uuid) from public;
grant execute on function public.am_my_wordlists(uuid) to anon, authenticated;
