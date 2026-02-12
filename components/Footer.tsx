import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { ViewType } from '../App';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-400 pt-32 pb-12 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="space-y-10">
            <div className="flex items-center gap-4">
              <svg width="36" height="36" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 shrink-0">
                <path d="M2 10L14 3L26 10L14 17L2 10Z" fill="white" />
                <path d="M2 18L14 11L26 18L14 25L2 18Z" fill="#f39c12" />
              </svg>
              <div className="flex flex-col">
                <span className="text-4xl font-black font-heading text-white tracking-tight leading-none">NOVENTRA</span>
                <span className="text-[11px] font-bold text-[#f39c12] tracking-[0.3em] uppercase mt-3">Realty & Property Management</span>
              </div>
            </div>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              Redefining the residential experience through institutional technology and boutique white-glove service across North Texas.
            </p>
            <div className="flex space-x-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-[#003366] hover:text-white transition-all border border-white/5 hover:border-blue-500">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black font-heading mb-10 text-xl uppercase tracking-widest border-l-4 border-[#f39c12] pl-6">Management</h4>
            <ul className="space-y-6 text-lg font-bold">
              <li><button onClick={() => onNavigate('residential')} className="hover:text-[#f39c12] transition-colors">Residential Services</button></li>
              <li><button onClick={() => onNavigate('commercial')} className="hover:text-[#f39c12] transition-colors">Commercial Solutions</button></li>
              <li><button onClick={() => onNavigate('listings')} className="hover:text-[#f39c12] transition-colors">Search Listings</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#f39c12] transition-colors">All Offerings</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black font-heading mb-10 text-xl uppercase tracking-widest border-l-4 border-blue-500 pl-6">Company</h4>
            <ul className="space-y-6 text-lg font-bold">
              <li><button onClick={() => onNavigate('about')} className="hover:text-blue-400 transition-colors">Our Story</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-blue-400 transition-colors">Insights & News</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-blue-400 transition-colors">Contact HQ</button></li>
              <li><button onClick={() => onNavigate('resources')} className="hover:text-blue-400 transition-colors">Owner Resources</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black font-heading mb-10 text-xl uppercase tracking-widest border-l-4 border-orange-500 pl-6">TX Headquarters</h4>
            <ul className="space-y-10 text-lg font-medium">
              <li className="flex items-start space-x-6">
                <MapPin className="w-8 h-8 text-[#f39c12] shrink-0" />
                <span className="text-slate-300">One Noventra Plaza, Suite 1000<br />Dallas, TX 75201</span>
              </li>
              <li className="flex items-center space-x-6">
                <Phone className="w-8 h-8 text-blue-500 shrink-0" />
                <span className="text-slate-300 font-bold">(800) 555-NOVA</span>
              </li>
              <li className="flex items-center space-x-6">
                <Mail className="w-8 h-8 text-orange-500 shrink-0" />
                <span className="text-slate-300">partner@noventra.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-xs font-black uppercase tracking-[0.3em] text-slate-500">
          <p>© 2024 Noventra Realty & Property Management Inc. TREC #987654</p>
          <div className="flex space-x-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Fair Housing</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;