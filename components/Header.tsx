import React, { useState } from 'react';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { ViewType } from '../App';

interface HeaderProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
  onRentalAnalysisClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onRentalAnalysisClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (view: ViewType, sectionId?: string) => {
    onNavigate(view, sectionId);
    setIsMobileMenuOpen(false);
  };

  const NavItem = ({ title, view, children }: { title: string, view?: ViewType, children?: React.ReactNode }) => (
    <div className="relative group cursor-pointer py-4">
      <button 
        onClick={() => view && handleNav(view)}
        className="flex items-center space-x-1 text-slate-700 hover:text-blue-900 transition-colors font-semibold"
      >
        <span>{title}</span>
        {children && <ChevronDown className="w-4 h-4" />}
      </button>
      {children && (
        <div className="absolute left-0 top-full hidden group-hover:block min-w-[280px] bg-white shadow-2xl border border-slate-100 rounded-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );

  const DropdownItem = ({ label, view, sectionId, onClick }: { label: string, view?: ViewType, sectionId?: string, onClick?: () => void }) => (
    <button 
      onClick={() => {
        if (onClick) onClick();
        if (view) handleNav(view, sectionId);
      }}
      className="w-full text-left block px-6 py-3.5 hover:bg-slate-50 text-slate-600 hover:text-blue-700 transition-colors whitespace-nowrap text-sm font-bold"
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 w-full bg-white/95 backdrop-blur-md z-[100] border-b border-slate-100 shadow-sm">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center h-24">
          {/* Logo Section */}
          <button onClick={() => handleNav('home')} className="flex items-center cursor-pointer text-left gap-3">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 shrink-0">
              <path d="M2 10L14 3L26 10L14 17L2 10Z" fill="#003366" />
              <path d="M2 18L14 11L26 18L14 25L2 18Z" fill="#f39c12" />
            </svg>
            <div className="flex flex-col">
              <span className="text-2xl md:text-3xl font-black font-heading tracking-tight text-[#003366] leading-none">NOVENTRA</span>
              <span className="text-[10px] md:text-xs font-bold text-slate-500 tracking-[0.2em] uppercase whitespace-nowrap mt-1">Realty & Property Management</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-8">
            <NavItem title="Home" view="home" />
            <NavItem title="Services" view="services">
              <DropdownItem label="All Services" view="services" />
              <DropdownItem label="Residential Management" view="residential" />
              <DropdownItem label="Commercial Management" view="commercial" />
              <DropdownItem label="Free Rental Analysis" onClick={onRentalAnalysisClick} />
            </NavItem>
            <NavItem title="Listings" view="listings" />
            <NavItem title="Owner Resources" view="resources">
              <DropdownItem label="Resource Center" view="resources" />
              <DropdownItem label="FAQ" view="resources" sectionId="faq-section" />
              <DropdownItem label="Owner Portal" view="resources" sectionId="portal-section" />
              <DropdownItem label="Tenant Portal" view="resources" sectionId="portal-section" />
            </NavItem>
            <NavItem title="Company" view="about">
              <DropdownItem label="About Noventra" view="about" />
              <DropdownItem label="Our Blog" view="blog" />
              <DropdownItem label="Contact HQ" view="contact" />
            </NavItem>
          </nav>

          {/* Contact & CTA */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex flex-col items-end">
              <div className="flex items-center space-x-2 text-slate-900">
                <Phone className="w-4 h-4 text-[#f39c12]" />
                <span className="font-bold">(800) 555-NOVA</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">24/7 Priority Support</span>
            </div>
            <button 
              onClick={onRentalAnalysisClick}
              className="bg-[#003366] hover:bg-blue-900 text-white px-10 py-3.5 rounded-full font-bold transition-all shadow-xl hover:shadow-blue-900/20 active:scale-95 text-sm uppercase"
            >
              Analyze My Property
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="xl:hidden p-2 text-[#003366]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 h-screen overflow-y-auto pb-20 p-6 space-y-4">
          <button onClick={() => handleNav('home')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">Home</button>
          <button onClick={() => handleNav('services')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">Services</button>
          <button onClick={() => handleNav('listings')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">Listings</button>
          <button onClick={() => handleNav('resources', 'portal-section')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">Portals & FAQ</button>
          <button onClick={() => handleNav('about')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">About</button>
          <button onClick={() => handleNav('contact')} className="w-full text-left py-4 px-6 text-xl font-bold border-b border-slate-50">Contact</button>
          <div className="pt-6">
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onRentalAnalysisClick(); }}
              className="w-full bg-[#f39c12] text-white py-5 rounded-2xl font-black text-lg shadow-lg uppercase tracking-widest"
            >
              FREE RENTAL ANALYSIS
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;