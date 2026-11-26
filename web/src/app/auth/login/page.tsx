import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";
export default function LoginPage(){return <main className="grid min-h-screen place-items-center bg-slate-100 p-5"><section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"><Link href="/" className="text-xl font-black text-[var(--navy)]">ST GROUP</Link><p className="mt-10 text-sm font-bold uppercase tracking-widest text-blue-700">Protected administration</p><h1 className="mt-2 text-3xl font-black">Admin sign in</h1><p className="mt-3 text-sm text-slate-500">Use a verified account assigned an administrative role.</p><Suspense><LoginForm/></Suspense></section></main>}
