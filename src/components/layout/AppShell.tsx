"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/footer";
import CartDrawer from "@/components/cart/CartDrawer";

// ✅ type as string[] (no `as const`)
const HIDE_HEADER_EXACT: readonly string[] = ["/home/landing-page", "/"];
const HIDE_HEADER_PREFIXES: readonly string[] = []; // e.g. "/auth"

const HIDE_FOOTER_EXACT: readonly string[] = ["/books"];   // 👈 route for app/books/page.tsx
const HIDE_FOOTER_PREFIXES: readonly string[] = ["/books/"]; // hide nested routes too

export default function AppShell({ children }: { children: React.ReactNode }) {
  const raw = usePathname() ?? "";
  const pathname = raw !== "/" ? raw.replace(/\/+$/, "") : "/";

  const hideHeader =
    HIDE_HEADER_EXACT.includes(pathname) ||
    HIDE_HEADER_PREFIXES.some((p) => pathname.startsWith(p));

  const hideFooter =
    HIDE_FOOTER_EXACT.includes(pathname) ||
    HIDE_FOOTER_PREFIXES.some((p) => pathname.startsWith(p));

  return (
    <div>
      {!hideHeader && <Header />}
      <main>{children}</main>
      <CartDrawer />
      {!hideFooter && <Footer />}
    </div>
  );
}
