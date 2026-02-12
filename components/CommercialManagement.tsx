import React from 'react';
import { Building2, TrendingUp, Shield, BarChart3 } from 'lucide-react';

const CommercialManagement: React.FC = () => {
  return (
    <section id="commercial" className="py-16 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
         <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale" />
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl space-y-8 mb-20">
          <div className="inline-flex items-center space-x-3 bg-white/10 px-5 py-2 rounded-full border border-white/10">
            <Building2 className="w-4 h-4 text-[#f39c12]" />
            <span className="text-xs font-black uppercase tracking-widest">Business-Class Solutions</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black font-heading tracking-tight leading-none">Commercial <br /><span className="text-[#f39c12]">Asset Excellence</span></h2>
          <p className="text-2xl text-slate-400 font-medium leading-relaxed">From medical offices to retail strips, Noventra provides institutional-grade management for business owners and commercial investors who demand maximum yield and compliance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <TrendingUp />, title: "Lease Optimization", desc: "Aggressive lease negotiation and tenant retention strategies designed for commercial scale." },
            { icon: <Shield />, title: "Risk Mitigation", desc: "Rigorous safety inspections and insurance compliance audits to protect your business interests." },
            { icon: <BarChart3 />, title: "Portfolio Analytics", desc: "Deep-dive financial modeling and market trend forecasting for informed long-term hold strategies." }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[3rem] backdrop-blur-md hover:bg-white/10 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-[#f39c12] text-white flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{item.title}</h3>
              <p className="text-lg text-slate-400 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommercialManagement;