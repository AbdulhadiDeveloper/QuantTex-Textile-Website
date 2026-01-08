"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

import type { Metadata } from "next";


// ... rest of your file
export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate network request
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* 1. Left Column: Contact Information */}
          <div className="lg:w-1/3">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Get in Touch</h1>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Have a technical question about a spare part or need a custom quotation? 
              Our engineering team is ready to assist you.
            </p>

            <div className="space-y-8">
              <ContactInfoBlock 
                icon={Phone} 
                title="Sales Support" 
                detail="+92 41 8899 778"
                subDetail="Mon-Sat, 9am - 6pm PKT"
              />
              <ContactInfoBlock 
                icon={Mail} 
                title="Email Inquiries" 
                detail="export@quanttex.com"
                subDetail="We respond within 24 hours"
              />
              <ContactInfoBlock 
                icon={MapPin} 
                title="Factory HQ" 
                detail="128 Industrial Estate, Sector 4"
                subDetail="Faisalabad, Pakistan 38000"
              />
            </div>

            {/* Visual Trust Element */}
            <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-100">
               <div className="flex items-center gap-3 mb-2">
                 <Clock className="text-blue-600 h-5 w-5" />
                 <h4 className="font-bold text-slate-900">Urgent Requirement?</h4>
               </div>
               <p className="text-sm text-slate-600">
                 For machine-down situations, call our 24/7 hotline directly at 
                 <span className="font-mono font-bold text-slate-900"> +92 300 1234567</span>
               </p>
            </div>
          </div>

          {/* 2. Right Column: The Form */}
          <div className="lg:w-2/3">
             <div className="bg-white border border-slate-200 rounded-2xl p-8 lg:p-10 shadow-sm">
                
                {formStatus === "success" ? (
                  <div className="h-[400px] flex flex-col items-center justify-center text-center animate-in fade-in zoom-in">
                    <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                       <CheckCircle size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Received</h3>
                    <p className="text-slate-500 max-w-sm">
                      Thank you for contacting QuantTex. Your Ticket ID is #QT-8829. 
                      Our sales team will email you shortly.
                    </p>
                    <Button variant="outline" className="mt-8" onClick={() => setFormStatus("idle")}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">
                      Send Inquiry
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <InputGroup label="Full Name" placeholder="e.g. Ali Ahmed" required />
                       <InputGroup label="Company Name" placeholder="e.g. Crescent Textiles" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <InputGroup label="Email Address" type="email" placeholder="ali@crescent.com" required />
                       <InputGroup label="Phone / WhatsApp" placeholder="+92 ..." />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Message / Part Numbers</label>
                      <textarea 
                        className="w-full min-h-[120px] bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-y"
                        placeholder="Please include Part # if available (e.g. SP-204)..."
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="primary" 
                      className="w-full h-12 text-base"
                      disabled={formStatus === "submitting"}
                    >
                      {formStatus === "submitting" ? "Sending..." : "Submit Inquiry"}
                      {!formStatus && <Send size={18} className="ml-2" />}
                    </Button>
                  </form>
                )}
             </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Reusable Helper Components

function ContactInfoBlock({ icon: Icon, title, detail, subDetail }: any) {
  return (
    <div className="flex gap-4">
       <div className="h-12 w-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
         <Icon size={20} />
       </div>
       <div>
         <h4 className="font-bold text-slate-900">{title}</h4>
         <p className="text-slate-800 font-medium mt-1">{detail}</p>
         <p className="text-slate-500 text-sm">{subDetail}</p>
       </div>
    </div>
  );
}

function InputGroup({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input 
        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-11 px-4 text-slate-900 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
        {...props}
      />
    </div>
  );
}