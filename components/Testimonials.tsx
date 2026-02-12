import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Marcus Aurelius",
      role: "Portfolio Landlord",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
      content: "Noventra transformed my underperforming properties. Their AI rental analysis was spot on, allowing me to adjust my rates and increase yield by 15% in just three months.",
      rating: 5
    },
    {
      name: "Jessica Chen",
      role: "Luxury Homeowner",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
      content: "Finding reliable management for high-end homes is tough. Noventra handles every detail with grace, from white-glove maintenance to premium tenant vetting.",
      rating: 5
    },
    {
      name: "David Silverstone",
      role: "First-Time Investor",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
      content: "As a new investor, I was terrified of the logistics. Noventra made it seamless. I get my reports monthly, and the rent is always in my account on time.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-10 bg-slate-50">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight">Trusted by Global Investors</h2>
            <p className="text-xl md:text-2xl text-slate-600">Our reputation is built on the success of our clients. Join the ranks of satisfied owners.</p>
          </div>
          <div className="hidden md:flex space-x-4 pb-2">
             <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center cursor-pointer hover:bg-white transition-colors bg-white/50">
               <span className="sr-only">Previous</span>
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
             </div>
             <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center cursor-pointer hover:bg-white transition-colors bg-white/50">
               <span className="sr-only">Next</span>
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-lg shadow-slate-200/50 relative">
              <Quote className="absolute top-10 right-10 w-12 h-12 text-slate-50" />
              <div className="flex text-yellow-400 mb-6">
                {Array.from({length: r.rating}).map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 italic text-xl leading-relaxed mb-8">"{r.content}"</p>
              <div className="flex items-center space-x-5">
                <img src={r.image} alt={r.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100" />
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{r.name}</h4>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;