import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3 space-y-12">
            <div className="space-y-4">
              <h2 className="text-5xl font-black font-heading text-slate-900 tracking-tight">Connect with <br /><span className="text-[#003366]">Noventra</span>.</h2>
              <p className="text-xl text-slate-500 font-medium leading-relaxed">Ready to optimize your portfolio? Our advisors are standing by to provide a personalized strategy for your assets.</p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Phone />, title: "Phone", info: "(800) 555-NOVA", sub: "24/7 Priority Support" },
                { icon: <Mail />, title: "Email", info: "partner@noventra.com", sub: "Response within 2 hours" },
                { icon: <MapPin />, title: "Headquarters", info: "One Noventra Plaza, Suite 1000", sub: "Dallas, TX 75201" },
                { icon: <Clock />, title: "Business Hours", info: "Mon - Fri: 8AM - 6PM", sub: "Emergency team available 24/7" }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-6 p-6 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                  <div className="w-12 h-12 bg-[#003366] text-white rounded-xl flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.title}</p>
                    <h4 className="text-xl font-bold text-[#003366]">{item.info}</h4>
                    <p className="text-sm font-medium text-slate-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-slate-50 p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#f39c12] opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              
              <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-8 py-5 rounded-2xl bg-white border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-600/5 font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-8 py-5 rounded-2xl bg-white border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-600/5 font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Property Type</label>
                  <select className="w-full px-8 py-5 rounded-2xl bg-white border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-600/5 font-bold appearance-none">
                    <option>Single Family Home</option>
                    <option>Multi-Family Unit</option>
                    <option>Commercial Property</option>
                    <option>Portfolio Management</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Phone Number</label>
                  <input type="tel" placeholder="(214) 555-0123" className="w-full px-8 py-5 rounded-2xl bg-white border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-600/5 font-bold" />
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">How can we help?</label>
                  <textarea placeholder="Describe your management needs..." rows={5} className="w-full px-8 py-6 rounded-[2rem] bg-white border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-600/5 font-bold resize-none"></textarea>
                </div>
                <button className="md:col-span-2 bg-[#003366] text-white py-6 rounded-2xl font-black text-xl tracking-widest hover:bg-blue-900 transition-all flex items-center justify-center space-x-4 shadow-2xl active:scale-95">
                  <span>SEND INQUIRY</span>
                  <Send className="w-6 h-6" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;