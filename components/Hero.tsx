import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, MapPin, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onRentalAnalysisClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onRentalAnalysisClick }) => {
  const heroImages = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        {heroImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <img 
              src={img} 
              alt={`Luxury Property Portfolio - Noventra Realty & Property Management`}
              className="w-full h-full object-cover"
              style={{ animation: index === currentIndex ? 'ken-burns 20s linear infinite' : 'none' }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/30 to-transparent"></div>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 w-full py-20">
        <div className="max-w-5xl space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-xl border border-white/20 px-8 py-3 rounded-full shadow-2xl">
            <MapPin className="w-5 h-5 text-[#f39c12]" />
            <span className="tracking-[0.2em] uppercase text-[#003366] text-xs font-black">Noventra Realty & Property Management</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-9xl lg:text-[8.5rem] font-black font-heading text-white leading-[0.9] tracking-tighter drop-shadow-2xl">
              Property <br />
              <span className="text-[#f39c12]">Refined.</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/95 max-w-3xl leading-relaxed font-medium drop-shadow-lg">
              The gold standard in North Texas residential management. Experience the fusion of elite technology and white-glove personal service.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 pt-6">
            <button 
              onClick={onRentalAnalysisClick}
              className="w-full sm:w-auto px-16 py-8 bg-[#003366] hover:bg-blue-900 text-white rounded-3xl font-black text-2xl shadow-2xl shadow-blue-900/40 transition-all flex items-center justify-center space-x-6 group active:scale-95 border border-white/10"
            >
              <span>FREE RENTAL ANALYSIS</span>
              <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
            </button>
            <button 
              onClick={(e: any) => {
                const el = document.getElementById('listings');
                if (el) window.scrollTo({ top: el.offsetTop - 96, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-16 py-8 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 rounded-3xl font-black text-2xl transition-all active:scale-95"
            >
              BROWSE LISTINGS
            </button>
          </div>
        </div>
      </div>
      
      <div className="hidden xl:flex absolute right-24 bottom-24 flex-col items-center space-y-4">
        <div className="w-48 h-48 bg-white/95 backdrop-blur-xl border-4 border-[#003366] rounded-full flex flex-col items-center justify-center text-[#003366] p-6 text-center shadow-2xl">
          <ShieldCheck className="w-16 h-16 text-[#f39c12] mb-1" />
          <span className="text-[11px] font-black uppercase tracking-tighter leading-tight">Elite <br /> Management</span>
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default Hero;