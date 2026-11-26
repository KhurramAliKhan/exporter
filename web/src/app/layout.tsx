import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: { default: "ST Group", template: "%s | ST Group" }, description: "Quality vehicles, commercial trucks, machinery, and spare parts." };

const links = [["Cars", "/cars"], ["Trucks", "/trucks"], ["Machinery", "/machinery"], ["Spare Parts", "/spare-parts"], ["About", "/about"], ["Contact", "/contact"]] as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header className="border-b border-slate-200 bg-white"><div className="shell flex min-h-20 items-center justify-between gap-6"><Link href="/" className="text-xl font-black tracking-tight text-[var(--navy)]">ST GROUP</Link><nav className="hidden gap-6 text-sm font-semibold lg:flex">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><div className="flex gap-3 text-sm font-semibold"><Link href="/account">Account</Link><Link href="/favorites" className="text-[var(--blue)]">Favorites</Link></div></div></header>{children}<footer className="mt-20 bg-[var(--navy)] py-12 text-slate-200"><div className="shell grid gap-6 md:grid-cols-2"><div><p className="font-black text-white">ST GROUP</p><p className="mt-2 max-w-lg text-sm text-slate-400">Vehicles, commercial equipment, and parts sourced for global customers.</p></div><div className="md:text-right"><Link href="/privacy" className="text-sm">Privacy</Link><span className="mx-3 text-slate-600">•</span><Link href="/terms" className="text-sm">Terms</Link></div></div></footer></body></html>;
}
