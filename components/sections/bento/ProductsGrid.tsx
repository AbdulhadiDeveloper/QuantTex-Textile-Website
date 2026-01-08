"use client";

import { Container } from "@/components/ui/Container";
import { ProductCard } from "./ProductCard";

export function ProductsGrid() {
  return (
    <section className="py-24 relative bg-slate-50/50">
      <Container>
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div className="max-w-xl">
             {/* Headline: Dark Slate with Blue Highlight */}
             <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">
               Manufacturing <span className="text-primary">Capabilities</span>
             </h2>
             
             {/* Subtext: Readable Grey */}
             <p className="text-slate-600 text-lg leading-relaxed">
               Comprehensive range of replacement parts compatible with Rieter, Schlafhorst, Murata, and Savio systems.
             </p>
           </div>
           
           {/* Decorative Number: Subtle Grey */}
           <div className="text-right hidden md:block">
             <span className="text-4xl font-mono font-bold text-slate-200">01</span>
           </div>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
          
          {/* Main Feature - Spinning */}
          <ProductCard 
            colSpan="col-span-2"
            title="Spinning Machinery"
            category="Core Line"
            count="4,200+"
            imageGradient="bg-gradient-to-tr from-blue-600 to-blue-900"
          />

          {/* Weaving */}
          <ProductCard 
            title="Weaving Spares"
            category="High Speed"
            count="1,850+"
            imageGradient="bg-gradient-to-bl from-indigo-600 to-violet-900"
          />

          {/* Winding */}
          <ProductCard 
            title="Auto Winders"
            category="Automation"
            count="920+"
            imageGradient="bg-gradient-to-br from-emerald-600 to-teal-900"
          />

          {/* Carding */}
          <ProductCard 
             title="Carding Parts"
             category="Pre-Processing"
             count="340+"
             imageGradient="bg-gradient-to-t from-orange-500 to-amber-900"
          />

           <ProductCard 
             colSpan="col-span-2"
             title="Electronic Sensors"
             category="Smart Components"
             count="210 Types"
             imageGradient="bg-gradient-to-r from-cyan-600 to-blue-600"
          />

           <ProductCard 
             title="Bearings & Rotors"
             category="Consumables"
             count="Unlimited"
             imageGradient="bg-gradient-to-tr from-slate-500 to-slate-800"
          />

        </div>
      </Container>
    </section>
  );
}