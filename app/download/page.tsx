"use client";

import { FileText, Download, Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// Mock Files
const downloads = [
  { category: "Product Catalogues", files: [
      { name: "General Spare Parts Catalogue 2025", size: "12.4 MB", type: "PDF" },
      { name: "Spinning Accessories Brochure", size: "4.1 MB", type: "PDF" },
      { name: "High-Speed Bearings Tech Sheet", size: "1.8 MB", type: "PDF" },
  ]},
  { category: "Technical Manuals", files: [
      { name: "Maintenance Guide: Rotor Series", size: "8.2 MB", type: "PDF" },
      { name: "Installation Manual: Electronic Sensors", size: "2.5 MB", type: "PDF" },
  ]},
  { category: "Corporate & ISO", files: [
      { name: "ISO 9001:2015 Certification", size: "0.5 MB", type: "PDF" },
      { name: "Company Profile Presentation", size: "15.0 MB", type: "PPTX" },
  ]}
];

export default function DownloadPage() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <Container>
         {/* Header */}
         <div className="mb-12 border-b border-slate-200 pb-8">
           <h1 className="text-4xl font-bold text-slate-900 mb-4">Download Center</h1>
           <p className="text-slate-600 text-lg max-w-2xl">
             Access technical documentation, brochures, and certificates. 
             Some technical drawings require a partner login.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Download List */}
          <div className="lg:col-span-2 space-y-12">
            {downloads.map((section) => (
              <div key={section.category}>
                <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider pl-1 border-l-4 border-blue-600">
                  {section.category}
                </h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
                   {section.files.map((file, i) => (
                     <div key={i} className="p-4 sm:p-6 flex items-center justify-between hover:bg-blue-50/50 transition-colors group">
                        <div className="flex items-center gap-4">
                           <div className="h-10 w-10 bg-white border border-slate-200 rounded flex items-center justify-center text-red-500 shadow-sm">
                             <FileText size={20} />
                           </div>
                           <div>
                             <h4 className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                               {file.name}
                             </h4>
                             <p className="text-xs text-slate-500 font-mono mt-0.5">{file.type} • {file.size}</p>
                           </div>
                        </div>
                        <Button size="sm" variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-600 hover:text-white">
                          <Download size={16} /> <span className="hidden sm:inline ml-2">Download</span>
                        </Button>
                     </div>
                   ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar Login Area */}
          <div>
             <div className="bg-slate-900 text-white rounded-xl p-8 sticky top-32 shadow-2xl">
                <div className="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mb-6">
                  <Lock size={24} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Partner Portal</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  Existing clients can log in to view detailed schematics, price lists, and order history.
                </p>
                <form className="space-y-4">
                  <input type="text" placeholder="Client ID" className="w-full bg-slate-800 border-slate-700 rounded h-10 px-3 text-sm focus:border-blue-500 focus:outline-none" />
                  <input type="password" placeholder="Password" className="w-full bg-slate-800 border-slate-700 rounded h-10 px-3 text-sm focus:border-blue-500 focus:outline-none" />
                  <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white">Secure Login</Button>
                </form>
             </div>
          </div>

        </div>
      </Container>
    </div>
  );
}