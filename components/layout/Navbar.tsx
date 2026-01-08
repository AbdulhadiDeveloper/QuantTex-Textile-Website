"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useScroll from "@/hooks/use-scroll";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const scrolled = useScroll(20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "News", href: "/news" },
    { name: "Download", href: "/download" },
    { name: "Inquiry", href: "/inquiry" },
    { name: "Contact us", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        // Light Mode: White background when scrolled, Slate text
        scrolled
          ? "bg-white/90 backdrop-blur-md border-slate-200 shadow-sm"
          : "bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          
          {/* 1. Logo Section (Industrial Blue) */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span
              className={cn(
                "text-xl font-bold tracking-tight font-sans transition-colors",
                // Simplified for Light Mode: Always Slate-900
                "text-slate-900"
              )}
            >
              Quant<span className="text-primary">Tex</span>
            </span>
          </Link>

          {/* 2. Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-1",
                  pathname === link.href
                    ? "text-primary font-semibold"
                    : "text-slate-600"
                )}
              >
                {link.name}
                {/* Active Indicator Dot */}
                {pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* 3. Action / Mobile Toggle */}
          <div className="flex items-center gap-4">
            
            {/* Desktop GET QUOTE Button -> /quote */}
            <Link href="/quote">
              <Button
                size="sm"
                className="hidden lg:flex bg-primary hover:bg-blue-700 text-white shadow-none rounded-none px-6 font-bold"
              >
                GET QUOTE
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 lg:hidden animate-in slide-in-from-top-5 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-slate-700 hover:text-primary border-b border-slate-100 pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobile GET QUOTE Button -> /quote */}
          <Link href="/quote" onClick={() => setMobileMenuOpen(false)}>
            <Button
              className="w-full bg-primary hover:bg-blue-700 text-white shadow-md rounded-sm font-bold tracking-wide"
            >
              GET QUOTE
            </Button>
          </Link> 
        </div>
      )}
    </header>
  );
}