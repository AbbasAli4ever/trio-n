import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/Header";

import CartDrawer from "@/components/cart/CartDrawer";
import Footer from "@/components/footer";
import AppShell from "@/components/layout/AppShell";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const bebas = Bebas_Neue({ variable: "--font-bebas-neue", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "TRIO By Maham",
  description: "",
  icons: { icon: "/images/Trio_logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${bebas.variable} antialiased min-h-dvh flex flex-col`}>
        {/* <Header /> */}
        {/* <main className="flex-1">{children}</main> */}
           <AppShell>{children}</AppShell>
        <CartDrawer />
        {/* <Footer /> */}
      </body>
    </html>
  );
}
