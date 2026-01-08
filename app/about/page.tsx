"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Users, Factory, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Page Header (Corporate Style) */}
      <div className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <Badge variant="outline" className="mb-4 text-blue-600 border-blue-200 bg-blue-50">SINCE 1982</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Engineering the <span className="text-blue-600">future</span> of textile manufacturing.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              From a small workshop in Faisalabad to a global OEM partner for major spinning mills. 
              QuantTex is synonymous with precision, durability, and innovation.
            </p>
          </motion.div>
        </Container>
      </div>

      {/* 2. The Infrastructure Grid (Stats) */}
      <section className="py-20 border-b border-slate-100">
        <Container>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard number="450k" label="Sq. Ft. Production Area" delay={0.1} />
              <StatCard number="120+" label="CNC Machines" delay={0.2} />
              <StatCard number="1,500" label="Global Mill Partners" delay={0.3} />
              <StatCard number="24/7" label="Support Operations" delay={0.4} />
           </div>
        </Container>
      </section>

      {/* 3. The Story & Values */}
      <section className="py-24">
        <Container>
          <div className="flex flex-col lg:flex-row gap-16 items-start">
             
             {/* Left: Content */}
             <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Philosophy</h2>
                <div className="space-y-6 text-slate-600">
                   <p>
                     At QuantTex, we believe that the efficiency of a spinning mill is determined by the precision of its smallest component. 
                     That is why we enforce a Zero-Tolerance policy on manufacturing defects.
                   </p>
                   <p>
                     By integrating Japanese CNC technology with German quality control standards, we produce spares that match 
                     or exceed OEM specifications at a fraction of the cost.
                   </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <FeatureItem text="ISO 9001:2015 Certified" />
                   <FeatureItem text="Swiss Metallurgy Grade" />
                   <FeatureItem text="Just-in-Time Logistics" />
                   <FeatureItem text="R&D Customization Lab" />
                </div>
             </div>

             {/* Right: Visual Abstract (Timeline) */}
             <div className="lg:w-1/2 w-full pl-0 lg:pl-12 border-l border-slate-200 relative">
                <h3 className="text-lg font-bold text-slate-900 mb-8 pl-6">Our Journey</h3>
                
                {/* Timeline Items */}
                <div className="space-y-12">
                   <TimelineItem 
                     year="1982" 
                     title="Foundation" 
                     desc="Established as a specialized foundry for loom parts." 
                   />
                   <TimelineItem 
                     year="1995" 
                     title="Expansion" 
                     desc="Installed first automated CNC line for rotor cup manufacturing." 
                   />
                   <TimelineItem 
                     year="2008" 
                     title="Global Export" 
                     desc="Started exports to Bangladesh, Vietnam, and Turkey." 
                   />
                   <TimelineItem 
                     year="2024" 
                     title="Digital Era" 
                     desc="Launched automated inventory tracking for key clients." 
                     isCurrent 
                   />
                </div>
             </div>

          </div>
        </Container>
      </section>
      
      {/* 4. Certifications Banner */}
      <div className="bg-slate-900 py-16">
        <Container className="text-center">
           <h3 className="text-white/60 text-sm font-bold uppercase tracking-widest mb-8">Accredited by Global Standards</h3>
           <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Using generic placeholders for Logos */}
              <div className="text-white text-2xl font-bold border border-white/20 px-6 py-2 rounded">ISO 9001</div>
              <div className="text-white text-2xl font-bold border border-white/20 px-6 py-2 rounded">CE MARK</div>
              <div className="text-white text-2xl font-bold border border-white/20 px-6 py-2 rounded">TÜV SÜD</div>
              <div className="text-white text-2xl font-bold border border-white/20 px-6 py-2 rounded">ASTM</div>
           </div>
        </Container>
      </div>

    </div>
  );
}

// --- Sub Components ---

function StatCard({ number, label, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-6 bg-slate-50 border border-slate-100 rounded-xl hover:border-blue-200 transition-colors"
    >
       <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2 font-mono tracking-tight">{number}</div>
       <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{label}</div>
    </motion.div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
       <CheckCircle2 className="text-blue-600 h-5 w-5" />
       <span className="text-slate-700 font-medium">{text}</span>
    </div>
  );
}

function TimelineItem({ year, title, desc, isCurrent }: any) {
  return (
    <div className="relative pl-6 group">
       {/* Dot on the line */}
       <span className={cn(
         "absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-white transition-all",
         isCurrent ? "border-blue-600 scale-125" : "border-slate-300 group-hover:border-blue-400"
       )} />
       
       <span className={cn("text-sm font-mono mb-1 block", isCurrent ? "text-blue-600 font-bold" : "text-slate-400")}>
         {year}
       </span>
       <h4 className="text-lg font-bold text-slate-900">{title}</h4>
       <p className="text-slate-500 text-sm mt-1 max-w-sm">{desc}</p>
    </div>
  );
}
// Note: You need to import cn for the timeline item to work
import { cn } from "@/lib/utils";