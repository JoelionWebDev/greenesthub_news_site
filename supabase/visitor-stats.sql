-- Greennest Hub visitor statistics (page views only)
-- Run this whole file once in Supabase Dashboard -> SQL Editor.
-- Safe to run again: every statement is idempotent.
--
-- Privacy: one row per page view with ONLY the site path + timestamp.
-- No visitor/session ID, cookie, IP address, user-agent or personal
-- data is stored, so the site honestly labels these PAGE VIEWS, not
-- unique visitors, and does not show an "online now" figure.
--
-- Security: the public anon key may INSERT one strict site path and
-- EXECUTE aggregate RPCs. It may NOT read raw page_visits rows.

create table if not exists public.page_visits (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  visited_at timestamptz not null default now()
);

-- Add the path guard to older tables too. NOT VALID avoids failing the
-- whole setup if an old table somehow contains a legacy row; the RLS
-- insert policy below still strictly checks every new row.
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'page_visits_path_guard'
      and conrelid = 'public.page_visits'::regclass
  ) then
    alter table public.page_visits
      add constraint page_visits_path_guard
      check (
        char_length(path) between 1 and 200
        and path ~ '^/[A-Za-z0-9/_%.~-]*$'
        and path not like '//%'
        and path <> '/stats'
        and path not like '/stats/%'
        and path <> '/admin'
        and path not like '/admin/%'
      ) not valid;
  end if;
end $$;

create index if not exists idx_page_visits_time
  on public.page_visits (visited_at desc);
create index if not exists idx_page_visits_path_time
  on public.page_visits (path, visited_at desc);

alter table public.page_visits enable row level security;

-- Remove the old public-read model and any earlier insert policy.
drop policy if exists "Public can read page visits" on public.page_visits;
drop policy if exists "Public can record page views" on public.page_visits;

-- Browser may record a current page view for a strict Greennest path.
-- visited_at is also bounded so rows cannot be backdated/future-dated
-- through the public API.
create policy "Public can record page views"
  on public.page_visits
  for insert
  to anon, authenticated
  with check (
    char_length(path) between 1 and 200
    and path ~ '^/[A-Za-z0-9/_%.~-]*$'
    and path not like '//%'
    and path <> '/stats'
    and path not like '/stats/%'
    and path <> '/admin'
    and path not like '/admin/%'
    and visited_at >= now() - interval '5 minutes'
    and visited_at <= now() + interval '5 minutes'
  );

revoke all on table public.page_visits from public, anon, authenticated;
grant insert on table public.page_visits to anon, authenticated;

-- Footer summary: today uses Nigeria time; 7/30 days are rolling.
create or replace function public.get_page_view_summary()
returns table (
  today bigint,
  last_7_days bigint,
  last_30_days bigint,
  total bigint,
  counting_since timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    count(*) filter (
      where visited_at >=
        date_trunc('day', now() at time zone 'Africa/Lagos')
          at time zone 'Africa/Lagos'
    )::bigint as today,
    count(*) filter (
      where visited_at >= now() - interval '7 days'
    )::bigint as last_7_days,
    count(*) filter (
      where visited_at >= now() - interval '30 days'
    )::bigint as last_30_days,
    count(*)::bigint as total,
    min(visited_at) as counting_since
  from public.page_visits;
$$;

-- /stats range + top pages. Unknown ranges safely fall back to today.
create or replace function public.get_page_view_range(p_range text)
returns table (
  total bigint,
  counting_since timestamptz,
  pages jsonb
)
language sql
stable
security definer
set search_path = public
as $$
  with bounds as (
    select case
      when p_range = '7d' then now() - interval '7 days'
      when p_range = '30d' then now() - interval '30 days'
      when p_range = 'total' then null::timestamptz
      else date_trunc('day', now() at time zone 'Africa/Lagos')
        at time zone 'Africa/Lagos'
    end as starts_at
  ),
  filtered as (
    select pv.path, pv.visited_at
    from public.page_visits pv
    cross join bounds b
    where b.starts_at is null or pv.visited_at >= b.starts_at
  ),
  top_pages as (
    select path, count(*)::bigint as views
    from filtered
    group by path
    order by views desc, path asc
    limit 20
  )
  select
    (select count(*)::bigint from filtered) as total,
    (select min(visited_at) from public.page_visits) as counting_since,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object('path', path, 'views', views)
          order by views desc, path asc
        )
        from top_pages
      ),
      '[]'::jsonb
    ) as pages;
$$;

revoke all on function public.get_page_view_summary() from public;
revoke all on function public.get_page_view_range(text) from public;
grant execute on function public.get_page_view_summary() to anon, authenticated;
grant execute on function public.get_page_view_range(text) to anon, authenticated;

-- Quick check (should return one row; zeros are real before first view):
-- select * from public.get_page_view_summary();
