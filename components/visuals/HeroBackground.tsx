"use client";
import { motion } from "framer-motion";

export function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-white">
      
      {/* 1. Grid Pattern - DARK GREY Lines now */}
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          // Change white (255) to slate (100)
          backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.2) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)' // Keeps the center visible
        }}
      />

      {/* 2. Soft Gradient Blobs (Pastel colors for Light Mode) */}
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        // Blue Gradient
        className="absolute -top-[10%] -left-[10%] w-[800px] h-[800px] bg-blue-100/80 blur-[100px] rounded-full mix-blend-multiply"
      />
      
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        // Cyan/Teal Gradient
        className="absolute top-[20%] -right-[10%] w-[600px] h-[600px] bg-cyan-100/80 blur-[100px] rounded-full mix-blend-multiply"
      />
    </div>
  );
}