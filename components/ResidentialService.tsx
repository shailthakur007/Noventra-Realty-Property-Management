import React from 'react';
import { Home, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const ResidentialService: React.FC = () => {
  return (
    <section id="residential" className="py-16 bg-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
          <div className="lg:w-1/2">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200" 
                alt="Residential Property Management"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl">
                <div className="flex items-center space-x-4 mb-4">
                  <Home className="text-[#003366] w-8 h-8" />
                  <span className="text-xl font-black text-[#003366] uppercase tracking-tighter">Premium Housing</span>
                </div>
                <p className="text-slate-600 font-bold leading-relaxed">Managing over 1,500 luxury units across the Metroplex with a 98% occupancy rate.</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-10">
            <h2 className="text-5xl md:text-6xl font-black font-heading text-slate-900 tracking-tight">Residential <br /><span className="text-[#f39c12]">Management Specialists</span></h2>
            <p className="text-2xl text-slate-600 font-medium leading-relaxed">Our residential team focuses exclusively on high-value single-family homes and luxury multi-family complexes. We don't just find tenants; we find the <i>right</i> tenants.</p>
            
            <div className="space-y-6">
              {[
                { title: "AI-Driven Marketing", desc: "We use high-key staging and neural-engine pricing to minimize vacancy days." },
                { title: "Concierge Maintenance", desc: "Vetted vendors provide 24/7 service without premium pricing markups." },
                { title: "Financial Transparency", desc: "Real-time owner portals with monthly disbursements and tax-ready reports." }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-8 h-8 text-blue-600 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResidentialService;