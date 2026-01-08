"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ChevronRight, Package, AlertCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { products, categories, type Product } from "@/lib/product-data";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter Logic
  const filteredProducts = products.filter((item) => {
    const matchesCategory = activeCategory === "All Categories" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <Container>
        
        {/* 1. Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Product Catalogue</h1>
            <p className="text-slate-500 mt-2">Browsing {filteredProducts.length} high-precision components</p>
          </div>
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input 
              type="text" 
              placeholder="Search by name or code..." 
              className="w-full bg-white border border-slate-200 pl-10 pr-4 py-2 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* 2. Sidebar (Categories) */}
          <aside className="w-full lg:w-64 flex-shrink-0">
             <div className="bg-white rounded-xl border border-slate-200 p-4 sticky top-28 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-slate-900 font-semibold px-2">
                   <Filter size={16} />
                   Categories
                </div>
                <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "text-left px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap",
                        activeCategory === cat 
                          ? "bg-blue-50 text-blue-600" 
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
             </div>
          </aside>

          {/* 3. Main Grid */}
          <main className="flex-1">
             {filteredProducts.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <ProductItem key={product.id} product={product} />
                  ))}
               </div>
             ) : (
               <div className="flex flex-col items-center justify-center py-20 text-slate-400 border border-dashed border-slate-300 rounded-xl">
                 <Package size={48} className="mb-4 opacity-50" />
                 <p>No products found matching "{searchQuery}"</p>
                 <Button variant="ghost" className="mt-4 text-blue-600" onClick={() => {setSearchQuery(""); setActiveCategory("All Categories")}}>
                   Clear Filters
                 </Button>
               </div>
             )}
          </main>

        </div>
      </Container>
    </div>
  );
}

// Sub-component: The Individual Product Card
function ProductItem({ product }: { product: Product }) {
  // Color code based on stock status
  const stockColor = {
    "In Stock": "text-emerald-600 bg-emerald-50 border-emerald-100",
    "Low Stock": "text-amber-600 bg-amber-50 border-amber-100",
    "Made to Order": "text-blue-600 bg-blue-50 border-blue-100",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer relative overflow-hidden"
    >
       {/* Top: Category & Code */}
       <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col">
             <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{product.category}</span>
             <span className="text-xs font-mono text-slate-500">#{product.code}</span>
          </div>
          <span className={cn("text-[10px] font-medium px-2 py-1 rounded-full border", stockColor[product.stock])}>
            {product.stock}
          </span>
       </div>

       {/* Visual Placeholder (Simulating Product Image) */}
       <div className="h-32 w-full bg-slate-50 rounded-lg mb-4 flex items-center justify-center group-hover:bg-blue-50/50 transition-colors">
          <Package className="text-slate-300 group-hover:text-blue-300 transition-colors" size={40} />
       </div>

       {/* Bottom: Title & Action */}
       <div className="flex items-end justify-between">
         <h3 className="font-bold text-slate-800 text-lg leading-tight pr-2 group-hover:text-blue-600 transition-colors">
           {product.name}
         </h3>
         <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <ChevronRight size={16} />
         </div>
       </div>
    </motion.div>
  );
}