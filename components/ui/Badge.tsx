import { cn } from "@/lib/utils";
import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "success" | "warning" | "outline";
}

export function Badge({ children, className, variant = "default", ...props }: BadgeProps) {
  
  const styles = {
    default: "bg-white/5 text-white/60 border-white/5",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_-4px_rgba(16,185,129,0.2)]",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    outline: "bg-transparent text-white/40 border-white/10"
  };

  return (
    <span 
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-mono font-medium tracking-wider uppercase leading-none",
        styles[variant],
        className
      )} 
      {...props}
    >
      {children}
    </span>
  );
}