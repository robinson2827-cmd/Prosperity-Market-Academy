-- Course videos, hosted on Bunny Stream (docs/videos/HOSTING-PLAN.md).
--
-- The website never decides who may watch. The `video-access` edge function asks can_watch()
-- here and only then signs a Bunny embed link that expires. A video is free when its row is in
-- free_items with kind 'video' (the videos in the free modules), and otherwise opens with the course.

alter table public.free_items drop constraint free_items_kind_check;
alter table public.free_items add constraint free_items_kind_check check (kind in ('lesson','lab','ex','video'));

create table public.videos (
  id text primary key,                         -- the site's key, e.g. investor-1-v1 (docs/videos/VIDEO-LIST.md)
  module_id text not null references public.modules on delete cascade,
  title text not null,
  bunny_id text unique,                        -- the Bunny Stream video id; empty until uploaded
  transcript text not null default '',         -- served with the link, so a paid transcript is protected too
  updated_at timestamptz not null default now()
);
alter table public.videos enable row level security;
-- Learners never read this table directly: the edge function reads it with the service role.
create policy videos_admin_read on public.videos for select using (public.is_admin());
create policy videos_admin_ins on public.videos for insert with check (public.is_admin());
create policy videos_admin_upd on public.videos for update using (public.is_admin()) with check (public.is_admin());
create policy videos_admin_del on public.videos for delete using (public.is_admin());
create trigger videos_audit after insert or update or delete on public.videos
  for each row execute function public.audit_change();

-- May this user watch this video? The same rules as lessons: admins, free items for any signed-in
-- account, otherwise an active entitlement to the video's course (a paused payment plan does not count).
create or replace function public.can_watch(p_uid uuid, p_video text) returns boolean
language sql stable security definer set search_path = public as $$
  select p_uid is not null and exists (
    select 1 from public.videos v join public.modules m on m.id = v.module_id
    where v.id = p_video and (
         exists (select 1 from public.profiles p where p.id = p_uid and p.role = 'admin')
      or exists (select 1 from public.free_items f where f.module_id = v.module_id and f.kind = 'video' and f.item_id = v.id)
      or public.has_course(p_uid, m.course_id)))
$$;
revoke execute on function public.can_watch(uuid, text) from public, anon, authenticated;
grant execute on function public.can_watch(uuid, text) to service_role;
