insert into public.categories(kind,slug,name,description,display_order) values
('car','cars','Cars','Passenger vehicles and SUVs',10),('truck','trucks','Trucks','Commercial trucks',20),('machinery','heavy-machinery','Heavy Machinery','Construction and industrial equipment',30),('part','spare-parts','Spare Parts','Replacement parts',40),('accessory','accessories','Accessories','Automotive accessories',50);
insert into public.manufacturers(slug,name,display_order) values ('toyota','Toyota',10),('isuzu','Isuzu',20),('komatsu','Komatsu',30),('bosch','Bosch',40);
insert into public.models(manufacturer_id,slug,name) select id,'land-cruiser','Land Cruiser' from public.manufacturers where slug='toyota';
insert into public.models(manufacturer_id,slug,name) select id,'forward','Forward' from public.manufacturers where slug='isuzu';
insert into public.products(category_id,manufacturer_id,model_id,slug,stock_number,title,year,price,currency,publication,published_at,description)
select c.id,m.id,mo.id,'2022-toyota-land-cruiser-gx','ST-FIC-1001','2022 Toyota Land Cruiser GX',2022,48500,'USD','published',now(),'Fictional development inventory item.' from public.categories c cross join public.manufacturers m cross join public.models mo where c.slug='cars' and m.slug='toyota' and mo.slug='land-cruiser';
insert into public.products(category_id,manufacturer_id,model_id,slug,stock_number,title,year,price_on_request,publication,published_at,description)
select c.id,m.id,mo.id,'2019-isuzu-forward-freezer-fictional','ST-FIC-2001','2019 Isuzu Forward Freezer Truck',2019,true,'published',now(),'Fictional development inventory item.' from public.categories c cross join public.manufacturers m cross join public.models mo where c.slug='trucks' and m.slug='isuzu' and mo.slug='forward';
