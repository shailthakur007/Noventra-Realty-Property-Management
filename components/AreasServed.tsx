import React from 'react';
import { MapPin, ArrowRight, Compass } from 'lucide-react';

const AreasServed: React.FC = () => {
  const cities = [
    "Frisco", "Plano", "Grapevine", "Allen", 
    "McKinney", "Prosper", "Little Elm", "Dallas", 
    "Addison", "Garland", "Arlington", "Fort Worth", 
    "Irving", "Lewisville"
  ];

  return (
    <section id="areas-served" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white -skew-x-12 translate-x-1/4 pointer-events-none shadow-2xl"></div>
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center space-x-3 bg-white px-5 py-2 rounded-full border border-slate-100 shadow-sm">
              <Compass className="w-5 h-5 text-[#f39c12]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#003366]">Strategic Footprint</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black font-heading text-[#003366] tracking-tight leading-[1.1]">
              Premier North Texas <br />
              <span className="text-[#f39c12]">Service Corridors.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed">
              Noventra delivers institutional-grade oversight across the Metroplex’s most high-growth zip codes. 
              While we maintain a focused presence in these primary markets, our operational reach is 
              <span className="text-[#003366] font-extrabold"> rapidly scaling</span>. 
              Inquire today if your assets are located in emerging neighborhoods not listed below.
            </p>
          </div>
          
          <div className="hidden lg:flex flex-col items-end space-y-4 pt-12">
            <div className="w-24 h-1 bg-[#003366] rounded-full"></div>
            <div className="w-16 h-1 bg-[#f39c12] rounded-full"></div>
            <div className="w-32 h-1 bg-slate-200 rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-5">
          {cities.map((city, index) => (
            <div 
              key={index}
              className="group bg-white hover:bg-[#003366] border border-slate-100 p-8 rounded-[2rem] transition-all duration-500 cursor-default shadow-sm hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="flex flex-col justify-between h-full space-y-4">
                <MapPin className="w-5 h-5 text-[#f39c12] group-hover:scale-110 transition-transform" />
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900 group-hover:text-white transition-colors tracking-tight">{city}</span>
                  <ArrowRight className="w-4 h-4 text-[#f39c12] opacity-0 group-hover:opacity-100 transition-all -translate-x-3 group-hover:translate-x-0" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Agent" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm font-bold text-slate-500">
              <span className="text-[#003366] font-black">24/7 Dedicated Support</span> available in every listed territory.
            </p>
          </div>
          
          <button className="px-12 py-5 bg-[#003366] hover:bg-blue-900 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl transition-all active:scale-95">
            Expand Our Reach to Your Area
          </button>
        </div>
      </div>
    </section>
  );
};

export default AreasServed;