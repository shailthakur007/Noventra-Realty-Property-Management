import React from 'react';
import { ShieldCheck, Heart, CircleDollarSign, RotateCw } from 'lucide-react';

const Guarantees: React.FC = () => {
  const items = [
    { icon: <ShieldCheck className="w-10 h-10" />, title: "Eviction Guarantee", desc: "We cover the costs if an eviction is necessary.", color: "from-blue-500 to-blue-600" },
    { icon: <Heart className="w-10 h-10" />, title: "Happiness Guarantee", desc: "Not satisfied? Cancel anytime with a 30-day notice.", color: "from-teal-400 to-teal-500" },
    { icon: <CircleDollarSign className="w-10 h-10" />, title: "Results Guarantee", desc: "We don't get paid until your property is rented.", color: "from-orange-500 to-orange-600" },
    { icon: <RotateCw className="w-10 h-10" />, title: "Leasing Guarantee", desc: "If a tenant leaves early, we re-lease it for free.", color: "from-green-500 to-green-600" }
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="relative group p-10 rounded-[3rem] bg-slate-50 overflow-hidden text-center hover:bg-slate-100 transition-all">
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${item.color}`}></div>
              <div className="inline-flex p-5 bg-white rounded-2xl shadow-md text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold font-heading text-slate-900 mb-3">{item.title}</h4>
              <p className="text-base text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guarantees;