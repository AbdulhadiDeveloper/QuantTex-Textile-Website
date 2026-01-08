"use client";

import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  title: string;
  category: string;
  count: string;
  colSpan?: "col-span-1" | "col-span-2";
  imageGradient: string; 
}

export function ProductCard({ title, category, count, colSpan = "col-span-1", imageGradient }: ProductCardProps) {
  return (
    <div 
      className={cn(
        "group cursor-pointer relative min-h-[240px] flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300", 
        colSpan
      )}
    >
      
      {/* 1. Abstract Background Tint (Simulating technical depth) */}
      <div className={cn("absolute inset-0 opacity-10 transition-transform duration-700 group-hover:scale-105", imageGradient)} />
      
      {/* 2. Top Content (Category Badge) */}
      <div className="relative z-10 p-6 flex justify-between items-start">
        <span className="inline-flex items-center justify-center h-8 px-3 rounded-full bg-slate-100 border border-slate-200 text-[10px] uppercase tracking-wider text-slate-600 font-semibold group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
          {category}
        </span>
        
        {/* Arrow Icon */}
        <div className="h-8 w-8 rounded-full flex items-center justify-center bg-transparent group-hover:bg-blue-600 transition-colors">
           <ArrowUpRight 
             className="text-slate-400 group-hover:text-white transition-colors duration-300" 
             size={18}
           />
        </div>
      </div>

      {/* 3. Bottom Content (Title & Stats) */}
      <div className="relative z-10 p-6 mt-auto">
        <h3 className="text-2xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2">
           <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
           <p className="text-slate-500 text-sm font-mono font-medium">
             {count} Available Units
           </p>
        </div>
      </div>
    </div>
  );
}