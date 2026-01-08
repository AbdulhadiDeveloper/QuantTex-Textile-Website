"use client";

import { useState } from "react";
import { Send, FileText, CheckCircle2, ShieldCheck, Truck, AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function GetQuotePage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <Container>
        {/* Simplified Header for Focus */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-wide mb-4">
            <FileText size={14} /> Immediate RFQ
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Request Proforma Invoice
          </h1>
          <p className="text-slate-600">
            Submit your part numbers below. Our sales team will email you a formal price quotation (PI) with shipping costs within 4 hours.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-600 px-8 py-4 flex items-center justify-between">
              <h3 className="text-white font-bold text-lg">Fast-Track Quote Form</h3>
              <div className="flex items-center gap-2 text-blue-100 text-xs font-bold uppercase">
                <ShieldCheck size={14} /> Priority Handling
              </div>
            </div>
            
            <div className="p-8 md:p-12">
              {isSubmitted ? (
                <div className="text-center py-12 animate-in zoom-in">
                  <div className="h-20 w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Quote Request Priority #8821</h2>
                  <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    We have received your RFQ. Since you used the Fast-Track form, your request has been assigned to our Senior Sales Engineer.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">Submit Another Part</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Urgent Notice */}
                  <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r flex gap-3">
                     <AlertTriangle className="text-amber-600 flex-shrink-0" size={20} />
                     <p className="text-sm text-amber-800">
                       <strong>Stock Availability:</strong> Due to high demand, please specify if you need immediate Air Cargo delivery or Standard Sea Freight.
                     </p>
                  </div>

                  {/* Section 1: Parts List */}
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                       01. List Required Parts
                    </label>
                    <textarea 
                      required
                      placeholder="Example: 
- 1,000 pcs Rotor Cup 33mm (Rieter)
- 500 pcs Wax Rollers (Schlafhorst)
- 20 pcs Electronic Board PCB-204"
                      className="w-full min-h-[180px] bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm resize-y"
                    ></textarea>
                  </div>

                  {/* Section 2: Contact & Shipping */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">Your Email (for PI)</label>
                        <input type="email" required className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="name@company.com" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">WhatsApp / Phone</label>
                        <input type="text" required className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+92 ..." />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">Company Name</label>
                        <input type="text" required className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Textile Mill Name" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">Shipping Mode</label>
                        <select className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer">
                           <option>Sea Freight (Cheapest)</option>
                           <option>Air Cargo (Fastest)</option>
                           <option>DHL / Courier (Samples)</option>
                        </select>
                     </div>
                  </div>

                  <Button type="submit" className="w-full h-16 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/20 rounded-xl transition-all transform hover:scale-[1.01]">
                    Generate Quote Now <Truck className="ml-2" />
                  </Button>

                </form>
              )}
            </div>
        </div>
      </Container>
    </div>
  );
}