import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AdminProduct = { id:string; title:string; stock_number:string; slug:string; price:number|null; currency:string; availability:string; publication:string; featured:boolean; year:number|null; created_at:string; categories:{name:string;slug:string}|null; manufacturers:{name:string}|null; models:{name:string}|null };

export async function getAdminDashboard() {
  const db=createSupabaseAdminClient();
  const [products,users,inquiries,recent] = await Promise.all([
    db.from("products").select("availability,publication",{count:"exact"}).is("deleted_at",null),
    db.from("profiles").select("id",{count:"exact",head:true}),
    db.from("inquiries").select("status",{count:"exact"}).in("status",["new","in_progress"]),
    db.from("products").select("id,title,stock_number,price,currency,availability,publication,created_at,categories(name,slug)").is("deleted_at",null).order("created_at",{ascending:false}).limit(5)
  ]);
  const error=products.error ?? users.error ?? inquiries.error ?? recent.error;
  if(error) return { error:error.message, total:0, available:0, sold:0, drafts:0, users:0, inquiries:0, recent:[] as AdminProduct[] };
  const rows=products.data ?? [];
  return { error:null, total:products.count ?? rows.length, available:rows.filter(r=>r.availability==="available").length, sold:rows.filter(r=>r.availability==="sold").length, drafts:rows.filter(r=>r.publication==="draft").length, users:users.count ?? 0, inquiries:inquiries.count ?? 0, recent:(recent.data ?? []) as unknown as AdminProduct[] };
}

export async function getAdminProducts(search="") {
  const db=createSupabaseAdminClient();
  let query=db.from("products").select("id,title,stock_number,slug,price,currency,availability,publication,featured,year,created_at,categories(name,slug),manufacturers(name),models(name)").is("deleted_at",null).order("created_at",{ascending:false}).limit(100);
  if(search) query=query.or(`title.ilike.%${search.replaceAll(",","")}%,stock_number.ilike.%${search.replaceAll(",","")}%`);
  const {data,error}=await query;
  return { products:(data ?? []) as unknown as AdminProduct[], error:error?.message ?? null };
}

export async function getProductFormOptions(){
  const db=createSupabaseAdminClient();
  const [categories,manufacturers,models]=await Promise.all([db.from("categories").select("id,name,kind").eq("is_active",true).order("display_order"),db.from("manufacturers").select("id,name").eq("is_active",true).order("name"),db.from("models").select("id,name,manufacturer_id").eq("is_active",true).order("name")]);
  return {categories:categories.data ?? [],manufacturers:manufacturers.data ?? [],models:models.data ?? [],error:categories.error?.message ?? manufacturers.error?.message ?? models.error?.message ?? null};
}

export async function getAdminCustomers(){const db=createSupabaseAdminClient();const {data,error}=await db.from("profiles").select("id,full_name,phone,country,is_active,created_at").order("created_at",{ascending:false}).limit(100);return {customers:data??[],error:error?.message??null}}
export async function getAdminInquiries(){const db=createSupabaseAdminClient();const {data,error}=await db.from("inquiries").select("id,name,email,phone,country,message,source,status,created_at,products(title,stock_number)").order("created_at",{ascending:false}).limit(100);return {inquiries:data??[],error:error?.message??null}}
export async function getAdminActivity(){const db=createSupabaseAdminClient();const {data,error}=await db.from("activity_logs").select("id,action,resource_type,resource_id,changes,created_at,profiles(full_name)").order("created_at",{ascending:false}).limit(100);return {activity:data??[],error:error?.message??null}}
