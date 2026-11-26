"use client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
export function SignOut(){const router=useRouter();return <button onClick={async()=>{await createSupabaseBrowserClient().auth.signOut();router.replace("/auth/login");router.refresh()}} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-300"><LogOut size={18}/>Sign out</button>}
