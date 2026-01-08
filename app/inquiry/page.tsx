"use client";

import { useState } from "react";
import { Send, FileText, CheckCircle2, ShieldCheck, Truck, CreditCard, AlertCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function InquiryPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <Container>
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wide mb-4">
            <FileText size={14} /> Official RFQ Portal
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Get a Factory Direct Quote
          </h1>
          <p className="text-slate-600 text-lg">
            Complete the specification form below. Our engineering team will check stock availability and email you a formal <strong>Proforma Invoice (PI)</strong> within 24 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* 1. LEFT COLUMN: The Quotation Form */}
          <div className="lg:w-2/3 w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Form Header */}
            <div className="bg-slate-900 px-8 py-5 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                 Details & Specifications
              </h3>
              <div className="hidden sm:flex items-center gap-2 text-green-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={14} /> SSL Secured
              </div>
            </div>
            
            <div className="p-8 lg:p-10">
              {isSubmitted ? (
                // SUCCESS STATE
                <div className="text-center py-16 animate-in fade-in zoom-in">
                  <div className="h-24 w-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Quote Request Received!</h2>
                  <p className="text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
                    Thank you. Your RFQ Reference ID is <span className="font-mono font-bold text-slate-900">#QT-{Math.floor(Math.random() * 10000)}</span>.
                    <br/><br/>
                    We have sent a confirmation email to you. A sales manager is currently reviewing your part requirements.
                  </p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                    Submit New Request
                  </Button>
                </div>
              ) : (
                // FORM STATE
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Section 1: Contact Details */}
                  <div className="space-y-5">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 text-blue-600">
                      01. Contact Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <InputGroup label="Full Name *" placeholder="e.g. John Smith" required />
                      <InputGroup label="Company Name *" placeholder="e.g. Atlas Textiles" required />
                      <InputGroup label="Work Email *" type="email" placeholder="purchase@company.com" required />
                      <InputGroup label="Phone / WhatsApp *" placeholder="+92 ..." required />
                    </div>
                  </div>

                  {/* Section 2: Technical Specs */}
                  <div className="space-y-5">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 text-blue-600">
                      02. Part Requirements
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Machinery Brand</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-lg h-11 px-4 text-slate-900 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all cursor-pointer">
                          <option value="">Select Brand...</option>
                          <option>Rieter</option>
                          <option>Schlafhorst</option>
                          <option>Murata</option>
                          <option>Savio</option>
                          <option>Toyota</option>
                          <option>Picanol</option>
                          <option>Mixed / Other</option>
                        </select>
                      </div>
                      <InputGroup label="Delivery Country *" placeholder="e.g. Turkey" required />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">List Part Numbers & Quantities *</label>
                      <textarea 
                        required
                        placeholder="Please detail your request. Example:
- 500 pcs Rotor Cups (Code: SP-204)
- 200 pcs Opening Rollers (Code: OR-99)
- Need CIF Price for Istanbul Port"
                        className="w-full min-h-[160px] bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none resize-y transition-all font-mono"
                      ></textarea>
                    </div>
                    
                    {/* Attachment Disclaimer */}
                    <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg border border-blue-100">
                       <AlertCircle size={18} className="text-blue-600 mt-0.5" />
                       <p className="text-xs text-blue-800">
                         <strong>Have drawings or an Excel sheet?</strong> Please submit this form first. You will receive an email confirmation immediately, to which you can reply with attachments.
                       </p>
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 rounded-lg transition-all flex items-center justify-center gap-2">
                    Generate Proforma Invoice Request <Send size={18} />
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* 2. RIGHT COLUMN: Trust Indicators */}
          <div className="lg:w-1/3 space-y-6">
             
             {/* Benefit 1 */}
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex gap-4 hover:border-blue-300 transition-colors">
               <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                 <ShieldCheck size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 mb-1">Manufacturer Pricing</h3>
                 <p className="text-sm text-slate-600 leading-snug">
                   Buy directly from our Faisalabad production line. No agent commissions.
                 </p>
               </div>
             </div>

             {/* Benefit 2 */}
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex gap-4 hover:border-emerald-300 transition-colors">
               <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                 <Truck size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 mb-1">Fast Export Logistics</h3>
                 <p className="text-sm text-slate-600 leading-snug">
                   24h Dispatch for in-stock items. We handle customs documentation (COO).
                 </p>
               </div>
             </div>

             {/* Benefit 3 */}
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex gap-4 hover:border-purple-300 transition-colors">
               <div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                 <CreditCard size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 mb-1">Accepted Payment</h3>
                 <p className="text-sm text-slate-600 leading-snug">
                   We accept L/C (Letter of Credit) for bulk orders and T/T Bank Transfer.
                 </p>
               </div>
             </div>

             {/* Contact Details */}
             <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Support Center</p>
                <div className="text-center bg-slate-100 rounded-xl p-6">
                   <p className="text-2xl font-bold text-slate-900 font-mono tracking-tight">+92 41 8899 778</p>
                   <p className="text-xs font-bold text-blue-600 mt-1">SALES HOTLINE (9 AM - 6 PM PKT)</p>
                   <p className="text-slate-500 text-sm mt-2">export@quanttex.com</p>
                </div>
             </div>

          </div>

        </div>
      </Container>
    </div>
  );
}

// Reusable Input Component
function InputGroup({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input 
        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-11 px-4 text-slate-900 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all"
        {...props}
      />
    </div>
  );
}