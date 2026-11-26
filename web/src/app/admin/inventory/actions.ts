"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/require-admin";

const productSchema=z.object({title:z.string().trim().min(3).max(180),stock_number:z.string().trim().min(2).max(60),category_id:z.uuid(),manufacturer_id:z.union([z.uuid(),z.literal("")]),model_id:z.union([z.uuid(),z.literal("")]),year:z.coerce.number().int().min(1900).max(2100).optional(),price:z.union([z.coerce.number().nonnegative(),z.literal("")]),currency:z.string().trim().length(3).transform(v=>v.toUpperCase()),stock_location:z.string().trim().max(120),description:z.string().trim().max(5000),publication:z.enum(["draft","published","unpublished"]),availability:z.enum(["available","reserved","sold"]),price_on_request:z.boolean()});

function slugify(value:string){return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,140)}

export async function createProduct(formData:FormData){
  const {user,db}=await requireAdmin(["super_admin","inventory_manager"]);
  const raw=Object.fromEntries(formData);const parsed=productSchema.safeParse({...raw,price_on_request:formData.get("price_on_request")==="on",year:raw.year||undefined});
  if(!parsed.success) redirect(`/admin/inventory/new?error=${encodeURIComponent(parsed.error.issues[0]?.message??"Invalid product")}`);
  const input=parsed.data;const slug=`${slugify(input.title)}-${slugify(input.stock_number)}`;
  const payload={title:input.title,stock_number:input.stock_number,slug,category_id:input.category_id,manufacturer_id:input.manufacturer_id||null,model_id:input.model_id||null,year:input.year??null,price:input.price===""?null:input.price,currency:input.currency,stock_location:input.stock_location||null,description:input.description||null,publication:input.publication,availability:input.availability,price_on_request:input.price_on_request,created_by:user.id,published_at:input.publication==="published"?new Date().toISOString():null};
  const {data,error}=await db.from("products").insert(payload).select("id").single();
  if(error) redirect(`/admin/inventory/new?error=${encodeURIComponent(error.message)}`);
  await db.from("activity_logs").insert({actor_id:user.id,action:"product.created",resource_type:"product",resource_id:data.id,changes:{title:input.title,stock_number:input.stock_number,publication:input.publication}});
  revalidatePath("/admin");revalidatePath("/admin/inventory");redirect("/admin/inventory?created=1");
}

export async function updateProductState(formData:FormData){
  const {user,db}=await requireAdmin(["super_admin","inventory_manager"]);const id=z.uuid().parse(formData.get("id"));const availability=z.enum(["available","reserved","sold"]).parse(formData.get("availability"));const publication=z.enum(["draft","published","unpublished","archived"]).parse(formData.get("publication"));
  const {error}=await db.from("products").update({availability,publication,published_at:publication==="published"?new Date().toISOString():null}).eq("id",id);if(error) redirect(`/admin/inventory?error=${encodeURIComponent(error.message)}`);
  await db.from("activity_logs").insert({actor_id:user.id,action:"product.status_changed",resource_type:"product",resource_id:id,changes:{availability,publication}});revalidatePath("/admin");revalidatePath("/admin/inventory");
}
