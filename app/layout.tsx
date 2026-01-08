import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar"; 
// 1. IMPORT FOOTER
import { Footer } from "@/components/layout/Footer"; 

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "QuantTex | Precision Textile Engineering",
  description: "Global leader in textile machinery spares and spinning technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={cn(
        inter.variable,
        jetbrains.variable,
        "font-sans bg-background h-full min-h-screen text-slate-900 flex flex-col antialiased selection:bg-blue-100 selection:text-blue-900"
      )}>
        <Navbar />
        
        <main className="flex-1 flex flex-col relative">
          {children}
        </main>
        
        {/* 2. PLACE FOOTER HERE */}
        <Footer />
      </body>
    </html>
  );
}