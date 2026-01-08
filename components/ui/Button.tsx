import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glow";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    
    const variants = {
      // Solid Blue - High Trust (Galaxy Style)
      primary: "bg-primary text-white hover:bg-blue-600 shadow-[0_0_20px_-5px_rgba(0,102,255,0.5)] border border-transparent",
      
      // White/Gray - Secondary Actions
      secondary: "bg-white text-black hover:bg-neutral-200 border border-transparent",
      
      // Wireframe - Low priority
      outline: "bg-transparent border border-white/10 text-white hover:bg-white/5 hover:border-white/20",
      
      // Text only
      ghost: "bg-transparent text-white/60 hover:text-white hover:bg-white/5",
      
      // Cyan Glow - High Tech/Data (YouQuant Style)
      glow: "bg-accent-teal/10 text-accent-teal border border-accent-teal/50 shadow-[0_0_20px_-5px_rgba(0,229,255,0.4)] hover:bg-accent-teal/20 hover:shadow-[0_0_30px_-5px_rgba(0,229,255,0.6)]",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs font-medium uppercase tracking-wider",
      md: "h-11 px-6 text-sm font-medium",
      lg: "h-14 px-8 text-base font-semibold",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md transition-all duration-300 active:scale-95 disabled:opacity-50 font-sans tracking-tight",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";