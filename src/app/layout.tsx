import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";

import "../styles/globals.css";
import Footer from "@/components/footer";
// Register fonts as CSS variables
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"], // Bebas only has one weight
});

export const metadata: Metadata = {
  title: "TRIO By Maham",
  description: "",
  // Add the favicon link to metadata
  icons: {
    icon: "/images/Trio_logo.png", // path to the favicon placed in the public directory
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Add the favicon link here */}
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
     <body className={`${geistSans.variable} ${geistMono.variable} ${bebas.variable} antialiased`}>

        {children}
        <Footer/>
      </body>
    </html>
  );
}
