"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight, Newspaper, Globe } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

// Mock Data
const newsItems = [
  {
    id: 1,
    date: "March 15, 2025",
    category: "Exhibition",
    title: "QuantTex to Showcase Innovation at ITMA Asia 2025",
    excerpt: "Join us at Booth H4-B22 as we unveil our new range of ceramic-coated rotor cups designed for high-speed open-end spinning.",
    imageColor: "bg-blue-600",
  },
  {
    id: 2,
    date: "January 10, 2025",
    category: "Corporate",
    title: "Annual Sustainability Report: Reducing Carbon Footprint by 30%",
    excerpt: "We are proud to announce the installation of a 5MW solar plant at our Faisalabad manufacturing unit.",
    imageColor: "bg-emerald-600",
  },
  {
    id: 3,
    date: "Nov 22, 2024",
    category: "Product Launch",
    title: "New 'Titan-Series' Bearings for High-Load Carding",
    excerpt: "Engineered with Swiss metallurgy, our new bearings offer 2x the lifespan of standard OEM parts.",
    imageColor: "bg-slate-700",
  },
  {
    id: 4,
    date: "Oct 05, 2024",
    category: "Awards",
    title: "Best Export Performance Award 2024",
    excerpt: "Chamber of Commerce recognizes QuantTex for expanding textile machinery exports to Vietnam and Indonesia.",
    imageColor: "bg-amber-500",
  },
];

export default function NewsPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <Container>
        {/* Header */}
        <div className="mb-16 max-w-2xl">
           <h1 className="text-4xl font-bold text-slate-900 mb-4">News & Media</h1>
           <p className="text-slate-600 text-lg">
             Stay updated with our latest technology launches, exhibition schedules, and corporate achievements.
           </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {newsItems.map((item, idx) => (
             <NewsCard key={item.id} item={item} index={idx} />
           ))}
        </div>
      </Container>
    </div>
  );
}

function NewsCard({ item, index }: any) {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      {/* Date Strip */}
      <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
         <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
           <Calendar size={14} />
           {item.date}
         </div>
         <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white", item.imageColor)}>
           {item.category}
         </span>
      </div>

      <div className="p-8 flex-1 flex flex-col items-start">
         <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
           {item.title}
         </h3>
         <p className="text-slate-600 text-sm mb-8 leading-relaxed line-clamp-3">
           {item.excerpt}
         </p>
         
         <div className="mt-auto pt-6 border-t border-slate-100 w-full flex items-center text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
            Read Full Article <ArrowRight size={16} className="ml-1" />
         </div>
      </div>
    </motion.article>
  );
}