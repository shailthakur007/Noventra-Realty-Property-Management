import React from 'react';
import { Shield, Cpu, MapPin, Users } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    { icon: <Users className="text-[#003366]" />, title: "The Team", desc: "Expert agents and licensed managers" },
    { icon: <Cpu className="text-[#f39c12]" />, title: "AI Studio", desc: "Proprietary market analysis and staging" },
    { icon: <MapPin className="text-orange-500" />, title: "TX Network", desc: "Unmatched local expertise across the state" },
    { icon: <Shield className="text-green-600" />, title: "Compliance", desc: "Zero-tolerance legal and safety rigor" },
  ];

  return (
    <section className="py-10 bg-white overflow-hidden" id="about">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-24">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" 
                alt="Noventra Corporate Excellence" 
                className="w-full h-auto" 
              />
            </div>
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-[#f39c12] rounded-full opacity-10 blur-[100px]"></div>
          </div>
          
          <div className="lg:w-1/2 space-y-10">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black font-heading text-slate-900 leading-tight">
                Where Tech Meets <br /><span className="text-[#003366]">Elite Realty</span>.
              </h2>
              <div className="h-2 w-24 bg-[#f39c12] rounded-full"></div>
            </div>
            
            <p className="text-2xl text-slate-600 leading-relaxed font-medium">
              Noventra Realty & Property Management was established to bridge the gap between institutional scale and boutique attention. We utilize the world's most advanced AI models to optimize your assets, while our human experts ensure your peace of mind. Our mission is to transform residential management into a high-performance investment class.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start space-x-6 group">
                  <div className="bg-slate-50 p-6 rounded-2xl group-hover:bg-white group-hover:shadow-xl transition-all duration-300">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl">{h.title}</h4>
                    <p className="text-base text-slate-500 font-medium leading-tight">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-[#003366] hover:bg-blue-900 text-white px-12 py-5 rounded-2xl font-black transition-all shadow-2xl active:scale-95 text-xl uppercase tracking-widest">
              Meet Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;