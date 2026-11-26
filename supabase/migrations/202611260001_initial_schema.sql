create extension if not exists pgcrypto;

create type public.app_role as enum ('super_admin','inventory_manager','sales_manager','customer');
create type public.product_kind as enum ('car','truck','machinery','part','accessory');
create type public.availability_status as enum ('available','reserved','sold');
create type public.publication_status as enum ('draft','published','unpublished','archived');
create type public.inquiry_status as enum ('new','in_progress','contacted','completed','closed');
create type public.inquiry_source as enum ('web','android');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (char_length(full_name) <= 120), phone text, country text,
  is_active boolean not null default true, deletion_requested_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.roles (id smallint generated always as identity primary key, name public.app_role not null unique);
create table public.user_roles (user_id uuid references public.profiles(id) on delete cascade, role_id smallint references public.roles(id) on delete cascade, created_at timestamptz not null default now(), primary key(user_id,role_id));
create table public.categories (id uuid primary key default gen_random_uuid(), parent_id uuid references public.categories(id), kind public.product_kind not null, slug text not null unique, name text not null, description text, image_key text, display_order integer not null default 0, is_active boolean not null default true, seo_title text, seo_description text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), deleted_at timestamptz);
create table public.manufacturers (id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null unique, logo_key text, display_order integer not null default 0, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.models (id uuid primary key default gen_random_uuid(), manufacturer_id uuid not null references public.manufacturers(id), slug text not null, name text not null, display_order integer not null default 0, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(manufacturer_id,slug));
create table public.products (
  id uuid primary key default gen_random_uuid(), category_id uuid not null references public.categories(id), manufacturer_id uuid references public.manufacturers(id), model_id uuid references public.models(id),
  slug text not null unique, stock_number text not null unique, sku text unique, title text not null, description text, year smallint check(year between 1900 and 2100), registration_year smallint,
  price numeric(14,2) check(price >= 0), currency char(3) not null default 'USD', price_on_request boolean not null default false, stock_location text,
  availability public.availability_status not null default 'available', publication public.publication_status not null default 'draft', featured boolean not null default false,
  seo_title text, seo_description text, published_at timestamptz, search_document tsvector generated always as (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(stock_number,'') || ' ' || coalesce(description,''))) stored,
  created_by uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now(), deleted_at timestamptz,
  check(price_on_request or price is not null)
);
create table public.vehicle_specifications (product_id uuid primary key references public.products(id) on delete cascade, mileage integer check(mileage >= 0), mileage_unit text check(mileage_unit in ('km','mi')), fuel_type text, transmission text, body_type text, engine_capacity_cc integer, drive_type text, steering_position text, exterior_color text, interior_color text, seating_capacity smallint, condition text);
create table public.truck_specifications (product_id uuid primary key references public.products(id) on delete cascade, truck_type text, axle_configuration text, load_capacity_kg numeric(12,2), gross_vehicle_weight_kg numeric(12,2));
create table public.machinery_specifications (product_id uuid primary key references public.products(id) on delete cascade, equipment_type text, operating_hours integer, engine_power_kw numeric(10,2), condition text);
create table public.part_specifications (product_id uuid primary key references public.products(id) on delete cascade, part_number text, condition text, quantity integer not null default 0 check(quantity >= 0));
create table public.part_compatibilities (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, manufacturer_id uuid references public.manufacturers(id), model_id uuid references public.models(id), year_from smallint, year_to smallint, check(year_from is null or year_to is null or year_from <= year_to));
create table public.product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, object_key text not null unique, alt_text text, width integer, height integer, display_order integer not null default 0, is_primary boolean not null default false, created_at timestamptz not null default now());
create unique index product_one_primary_image on public.product_images(product_id) where is_primary;
create table public.favorites (user_id uuid not null references public.profiles(id) on delete cascade, product_id uuid not null references public.products(id) on delete cascade, created_at timestamptz not null default now(), primary key(user_id,product_id));
create table public.inquiries (id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id) on delete set null, product_id uuid references public.products(id) on delete set null, name text not null, email text not null, phone text not null, country text, message text not null, source public.inquiry_source not null, status public.inquiry_status not null default 'new', assigned_to uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.inquiry_notes (id uuid primary key default gen_random_uuid(), inquiry_id uuid not null references public.inquiries(id) on delete cascade, author_id uuid not null references public.profiles(id), note text not null, created_at timestamptz not null default now());
create table public.banners (id uuid primary key default gen_random_uuid(), title text not null, subtitle text, image_key text not null, link_url text, display_order integer not null default 0, is_active boolean not null default true, starts_at timestamptz, ends_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.settings (key text primary key, value jsonb not null, is_public boolean not null default false, updated_by uuid references public.profiles(id), updated_at timestamptz not null default now());
create table public.content_pages (id uuid primary key default gen_random_uuid(), slug text not null unique, title text not null, body text not null, seo_title text, seo_description text, is_published boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.activity_logs (id bigint generated always as identity primary key, actor_id uuid references public.profiles(id), action text not null, resource_type text not null, resource_id text, changes jsonb, ip_hash text, created_at timestamptz not null default now());

create index products_public_listing_idx on public.products(publication,availability,created_at desc) where deleted_at is null;
create index products_category_idx on public.products(category_id); create index products_manufacturer_idx on public.products(manufacturer_id); create index products_model_idx on public.products(model_id); create index products_price_idx on public.products(price); create index products_year_idx on public.products(year); create index products_search_idx on public.products using gin(search_document);
create index inquiries_status_created_idx on public.inquiries(status,created_at desc); create index activity_actor_created_idx on public.activity_logs(actor_id,created_at desc);

create or replace function public.has_role(required public.app_role) returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.user_roles ur join public.roles r on r.id=ur.role_id where ur.user_id=auth.uid() and r.name=required) $$;
create or replace function public.is_admin() returns boolean language sql stable as $$ select public.has_role('super_admin') or public.has_role('inventory_manager') or public.has_role('sales_manager') $$;
create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at=now(); return new; end $$;
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();
create trigger inquiries_touch before update on public.inquiries for each row execute function public.touch_updated_at();

alter table public.profiles enable row level security; alter table public.roles enable row level security; alter table public.user_roles enable row level security; alter table public.categories enable row level security; alter table public.manufacturers enable row level security; alter table public.models enable row level security; alter table public.products enable row level security; alter table public.vehicle_specifications enable row level security; alter table public.truck_specifications enable row level security; alter table public.machinery_specifications enable row level security; alter table public.part_specifications enable row level security; alter table public.part_compatibilities enable row level security; alter table public.product_images enable row level security; alter table public.favorites enable row level security; alter table public.inquiries enable row level security; alter table public.inquiry_notes enable row level security; alter table public.banners enable row level security; alter table public.settings enable row level security; alter table public.content_pages enable row level security; alter table public.activity_logs enable row level security;
create policy "public reads active categories" on public.categories for select using(is_active and deleted_at is null);
create policy "public reads manufacturers" on public.manufacturers for select using(is_active);
create policy "public reads models" on public.models for select using(is_active);
create policy "public reads published products" on public.products for select using(publication='published' and deleted_at is null);
create policy "public reads vehicle specs" on public.vehicle_specifications for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "public reads truck specs" on public.truck_specifications for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "public reads machinery specs" on public.machinery_specifications for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "public reads part specs" on public.part_specifications for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "public reads part compatibility" on public.part_compatibilities for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "public reads product images" on public.product_images for select using(exists(select 1 from public.products p where p.id=product_id and p.publication='published' and p.deleted_at is null));
create policy "users read own profile" on public.profiles for select using(id=auth.uid() or public.is_admin());
create policy "users update own profile" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid());
create policy "users manage own favorites" on public.favorites for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "users read own inquiries" on public.inquiries for select using(user_id=auth.uid() or public.is_admin());
create policy "public reads active banners" on public.banners for select using(is_active and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>=now()));
create policy "public reads public settings" on public.settings for select using(is_public);
create policy "public reads published pages" on public.content_pages for select using(is_published);
create policy "admins read activity" on public.activity_logs for select using(public.is_admin());

insert into public.roles(name) values ('super_admin'),('inventory_manager'),('sales_manager'),('customer');
