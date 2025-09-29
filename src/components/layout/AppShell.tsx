"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/footer";
import CartDrawer from "@/components/cart/CartDrawer";

const HIDE_EXACT: readonly string[] = ["/home/landing-page", "/"]; // add/remove as needed
const HIDE_PREFIXES: readonly string[] = []; // e.g. "/auth", "/landing"

export default function AppShell({ children }: { children: React.ReactNode }) {
  // coerce null -> ""
  const raw = usePathname() ?? "";
  // normalize (strip trailing slash except root)
  const pathname = raw !== "/" ? raw.replace(/\/+$/, "") : "/";

  const hideHeader =
    HIDE_EXACT.includes(pathname) ||
    HIDE_PREFIXES.some((p) => pathname.startsWith(p));

  return (
    <div className="min-h-dvh flex flex-col">
      {!hideHeader && <Header />}
      <main className="flex-1">{children}</main>
      <CartDrawer />
      <Footer />
    </div>
  );
}
