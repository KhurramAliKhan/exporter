import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminRole = "super_admin" | "inventory_manager" | "sales_manager";

export async function requireAdmin(allowed?: AdminRole[]) {
  const auth = await createSupabaseServerClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) redirect("/auth/login?next=/admin");
  const db = createSupabaseAdminClient();
  const { data, error } = await db.from("user_roles").select("roles(name)").eq("user_id", user.id);
  if (error) redirect("/setup-required");
  const roles = (data ?? []).flatMap((entry) => {
    const role = entry.roles as unknown as { name?: AdminRole } | null;
    return role?.name ? [role.name] : [];
  });
  const adminRoles: AdminRole[] = ["super_admin", "inventory_manager", "sales_manager"];
  if (!roles.some((role) => adminRoles.includes(role))) redirect("/unauthorized");
  if (allowed && !roles.some((role) => allowed.includes(role))) redirect("/unauthorized");
  return { user, roles, db };
}
