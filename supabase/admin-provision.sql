-- Run only from the Supabase SQL editor or another trusted database-admin session.
-- Replace the email literal. This script never creates or stores a password.
begin;
insert into public.profiles(id,full_name)
select id,coalesce(raw_user_meta_data->>'full_name',email)
from auth.users where email='replace-admin@example.com'
on conflict(id) do nothing;
insert into public.user_roles(user_id,role_id)
select u.id,r.id from auth.users u cross join public.roles r
where u.email='replace-admin@example.com' and r.name='super_admin'
on conflict do nothing;
commit;
