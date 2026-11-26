create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare customer_role_id smallint;
begin
  insert into public.profiles(id,full_name)
  values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict(id) do nothing;
  select id into customer_role_id from public.roles where name='customer';
  if customer_role_id is not null then
    insert into public.user_roles(user_id,role_id) values(new.id,customer_role_id) on conflict do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create policy "users read own roles" on public.user_roles for select using(user_id=auth.uid());
create policy "authenticated read role names" on public.roles for select to authenticated using(true);

revoke all on function public.handle_new_user() from public, anon, authenticated;
