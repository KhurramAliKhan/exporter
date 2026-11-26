import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: { default: "ST Group", template: "%s | ST Group" }, description: "Quality vehicles, commercial trucks, machinery, and spare parts." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
