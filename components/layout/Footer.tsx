"use client";

import Link from "next/link";
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <Container className="pt-16 pb-8">
        
        {/* Top Grid: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group mb-4">
               <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shadow-md">
                 <span className="text-white font-bold text-lg">Q</span>
               </div>
               <span className="text-xl font-bold tracking-tight text-white">
                 Quant<span className="text-primary">Tex</span>
               </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Global leader in high-precision textile machinery spares. 
              ISO 9001:2015 Certified manufacturer serving spinning and weaving mills since 1982.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <SocialIcon icon={Linkedin} href="#" />
              <SocialIcon icon={Twitter} href="#" />
              <SocialIcon icon={Facebook} href="#" />
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><FooterLink href="/products">Product Catalogue</FooterLink></li>
              <li><FooterLink href="/about">Company Profile</FooterLink></li>
              <li><FooterLink href="/news">Global Exhibitions</FooterLink></li>
              <li><FooterLink href="/download">Technical Downloads</FooterLink></li>
              <li><FooterLink href="/inquiry">Request Quotation</FooterLink></li>
            </ul>
          </div>

          {/* Col 3: Contact Info (Vital for Industry) */}
          <div>
             <h3 className="font-bold text-white mb-6">Headquarters</h3>
             <ul className="space-y-4 text-sm text-slate-400">
               <li className="flex items-start gap-3">
                 <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                 <span>
                   128 Industrial Estate, Sector 4<br />
                   Faisalabad, Pakistan 38000
                 </span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                 <span>+92 41 8899 778</span>
               </li>
               <li className="flex items-center gap-3">
                 <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                 <span className="text-white">export@quanttex.com</span>
               </li>
             </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="font-bold text-white mb-6">Stay Connected</h3>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to our monthly stock updates and technical bulletins.
            </p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter work email" 
                className="bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-sm text-white focus:outline-none focus:border-primary transition-colors"
              />
              <Button size="sm" className="w-full bg-primary hover:bg-blue-700 text-white">
                Subscribe <ArrowRight size={14} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} QuantTex Engineering Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Trade</Link>
            <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

// Small helpers for clean code
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="hover:text-primary transition-colors flex items-center gap-1 group">
      <span className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-primary">›</span>
      {children}
    </Link>
  );
}

function SocialIcon({ icon: Icon, href }: any) {
  return (
    <Link href={href} className="h-8 w-8 rounded bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400">
      <Icon size={16} />
    </Link>
  );
}