import React from 'react';
import { Camera, Search, DollarSign, Wrench, BarChart, Gavel, ClipboardCheck, Scale, ArrowUpRight } from 'lucide-react';
import { ViewType } from '../App';

interface ServicesProps {
  onNavigate: (view: ViewType) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const services: { icon: React.ReactNode; color: string; title: string; desc: string; view: ViewType }[] = [
    { icon: <Camera />, color: "bg-blue-100 text-blue-600", title: "Property Marketing", desc: "Professional photography & 3D tours listed across 50+ platforms.", view: "listings" },
    { icon: <Search />, color: "bg-teal-100 text-teal-600", title: "Tenant Screening", desc: "Rigorous credit, criminal, and eviction checks to find the best fit.", view: "resources" },
    { icon: <DollarSign />, color: "bg-orange-100 text-orange-600", title: "Rent Collection", desc: "Fully automated online payments with guaranteed on-time delivery.", view: "resources" },
    { icon: <Wrench />, color: "bg-green-100 text-green-600", title: "Maintenance", desc: "24/7 emergency response with our network of vetted vendors.", view: "residential" },
    { icon: <BarChart />, color: "bg-purple-100 text-purple-600", title: "Financial Reporting", desc: "Real-time visibility through your dedicated owner portal.", view: "resources" },
    { icon: <Gavel />, color: "bg-red-100 text-red-600", title: "Eviction Protection", desc: "Comprehensive legal coverage and full management of filings.", view: "resources" },
    { icon: <ClipboardCheck />, color: "bg-amber-100 text-amber-600", title: "Inspections", desc: "Regular walkthroughs with digital reports and photo documentation.", view: "residential" },
    { icon: <Scale />, color: "bg-slate-100 text-slate-600", title: "Legal Compliance", desc: "Staying ahead of ever-changing local and state rental laws.", view: "about" }
  ];

  return (
    <section id="services" className="py-10 bg-slate-50">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight">Comprehensive Management</h2>
          <p className="text-xl md:text-2xl text-slate-600">Everything you need to turn your property into a hands-off, high-performance investment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div 
              key={i} 
              onClick={() => onNavigate(s.view)}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className={`${s.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">{s.title}</h3>
              <p className="text-base text-slate-500 mb-6 leading-relaxed">{s.desc}</p>
              <div className="flex items-center text-sm font-bold text-blue-600 opacity-100 transition-opacity">
                <span>Learn More</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;