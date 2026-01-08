// Removed Navbar import from here
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { ProductsGrid } from "@/components/sections/bento/ProductsGrid";

export default function Home() {
  return (
    // Note: No layout wrapper needed here, Layout.tsx handles it
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section (First Impression) */}
      <HeroSection />
      
      {/* 2. Products Grid (Content) */}
      <div className="relative z-20 bg-background">
        <ProductsGrid />
      </div>

    </div>
  );
}