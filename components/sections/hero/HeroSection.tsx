"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Factory, Truck, Settings } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroBackground } from "@/components/visuals/HeroBackground";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden bg-white">
      
      {/* Background with Grid Lines */}
      <HeroBackground />

      <Container className="relative z-10 flex flex-col items-center text-center">
        
        {/* 1. ISO Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-medium text-slate-600 shadow-sm">
             <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            ISO 9001:2015 CERTIFIED
          </span>
        </motion.div>

        {/* 2. Headline - SLATE 900 (Dark) */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-5xl text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 mb-6"
        >
          Precision Parts for <br className="hidden md:block" />
          <span className="text-primary">Modern Textiles</span>
        </motion.h1>

        {/* 3. Subheadline - SLATE 600 (Medium) */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-light"
        >
          Premier manufacturer of Spinning, Weaving, and Carding spare parts. 
          Empowering 1,500+ mills across 36 countries.
        </motion.p>

        {/* 4. Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2 group bg-blue-600 text-white hover:bg-blue-700">
            View Catalogue
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-slate-200 text-slate-700 hover:bg-slate-50">
            Global Enquiry
            <Globe size={16} />
          </Button>
        </motion.div>

        {/* 5. Stats Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 w-full max-w-5xl"
        >
           <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
             <StatItem label="Parts Range" value="12k+" change="SKUs Ready" icon={Settings} delay={0.6} />
             <StatItem label="Export" value="36" change="Countries" icon={Globe} delay={0.7} />
             <StatItem label="Experience" value="40yr" change="Since 1982" icon={Factory} delay={0.8} />
             <StatItem label="Logistics" value="24h" change="Dispatch" icon={Truck} delay={0.9} />
           </div>
        </motion.div>

      </Container>
    </section>
  );
}

// Helper: Updated text colors for light mode
function StatItem({ label, value, change, icon: Icon, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="p-6 bg-white hover:bg-slate-50 transition-colors flex flex-col items-center md:items-start text-center md:text-left group cursor-default"
    >
      <div className="flex items-center gap-2 mb-2 text-slate-400 group-hover:text-blue-600 transition-colors">
        <Icon size={16} />
        <span className="text-xs uppercase tracking-wider font-semibold">{label}</span>
      </div>
      <div className="flex items-end gap-2">
         <span className="text-2xl md:text-3xl font-mono font-medium text-slate-900 tracking-tighter">{value}</span>
         <span className="text-xs text-blue-500 mb-1 font-mono">{change}</span>
      </div>
    </motion.div>
  );
}