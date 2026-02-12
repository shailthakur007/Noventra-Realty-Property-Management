import React from 'react';
import { FileText, LifeBuoy, Key, Download, ChevronRight, UserCircle } from 'lucide-react';
import { ViewType } from '../App';

interface OwnerResourcesProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const OwnerResources: React.FC<OwnerResourcesProps> = ({ onNavigate }) => {
  const resources: { icon: React.ReactNode; title: string; desc: string; view: ViewType | 'owner-portal' | 'tenant-portal' }[] = [
    { icon: <Key />, title: "Owner Portal", desc: "Secure login for owners to view financial statements in real-time.", view: "owner-portal" },
    { icon: <UserCircle />, title: "Tenant Portal", desc: "Pay rent, submit maintenance requests, and sign documents online.", view: "tenant-portal" },
    { icon: <FileText />, title: "Management Agreement", desc: "Preview our transparent and fair management contracts.", view: "contact" },
    { icon: <LifeBuoy />, title: "Support Center", desc: "Access 24/7 guides for common landlord and tenant issues.", view: "contact" },
    { icon: <Download />, title: "TREC Forms", desc: "Standard Texas Real Estate Commission documents and notices.", view: "contact" }
  ];

  const faqs = [
    { q: "How quickly do you find tenants?", a: "Our average time-to-lease is 17 days, significantly faster than the North Texas average due to our AI-enhanced staging and neural pricing models." },
    { q: "What are your management fees?", a: "We offer flat-fee and percentage-based models starting at 7.9%. We never charge a maintenance markup or junk fees." },
    { q: "How do you handle late rent?", a: "We utilize automated daily notifications and strict compliance with Texas property code, ensuring a 99% on-time payment rate." }
  ];

  const handleResourceClick = (view: ViewType | 'owner-portal' | 'tenant-portal') => {
    if (view === 'owner-portal') {
      alert("Redirecting to the Secure Owner Portal...");
    } else if (view === 'tenant-portal') {
      alert("Redirecting to the Secure Tenant Portal...");
    } else {
      onNavigate(view);
    }
  };

  return (
    <section id="resources" className="py-16 bg-slate-50">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black font-heading text-slate-900 tracking-tight">Portals & Resources</h2>
              <p className="text-xl text-slate-500 mt-4">Access everything you need to manage your partnership with Noventra.</p>
            </div>
            
            <div id="portal-section" className="grid grid-cols-1 sm:grid-cols-2 gap-8 scroll-mt-32">
              {resources.map((r, i) => (
                <div 
                  key={i} 
                  onClick={() => handleResourceClick(r.view)}
                  className={`p-8 rounded-[2rem] border transition-all cursor-pointer group ${
                    r.view.includes('portal') 
                    ? 'bg-[#003366] text-white border-transparent shadow-2xl hover:bg-blue-900 scale-100 hover:scale-[1.02]' 
                    : 'bg-white text-slate-900 border-slate-100 shadow-sm hover:shadow-xl'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    r.view.includes('portal')
                    ? 'bg-white/10 text-[#f39c12]'
                    : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                  }`}>
                    {r.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{r.title}</h4>
                  <p className={`text-sm font-medium leading-relaxed mb-6 ${
                    r.view.includes('portal') ? 'text-white/70' : 'text-slate-500'
                  }`}>
                    {r.desc}
                  </p>
                  <div className={`flex items-center text-xs font-black uppercase tracking-widest ${
                    r.view.includes('portal') ? 'text-[#f39c12]' : 'text-blue-600'
                  }`}>
                    <span>{r.view.includes('portal') ? 'Login Now' : 'Access Resource'}</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="faq-section" className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 scroll-mt-32">
            <h3 className="text-3xl font-black font-heading text-[#003366] mb-10 uppercase tracking-tighter">Landlord Q&A</h3>
            <div className="space-y-10">
              {faqs.map((faq, i) => (
                <div key={i} className="space-y-3">
                  <h5 className="text-xl font-bold text-slate-900 flex items-center">
                    <div className="w-2 h-2 rounded-full bg-[#f39c12] mr-3"></div>
                    {faq.q}
                  </h5>
                  <p className="text-lg text-slate-500 font-medium leading-relaxed pl-5">{faq.a}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={() => onNavigate('contact')}
              className="w-full mt-12 py-5 bg-[#003366] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-900 transition-all shadow-lg"
            >
              Have More Questions? Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerResources;