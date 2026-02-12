import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UserPathCards from './components/UserPathCards';
import About from './components/About';
import Services from './components/Services';
import ResidentialService from './components/ResidentialService';
import CommercialManagement from './components/CommercialManagement';
import Properties from './components/Properties';
import OwnerResources from './components/OwnerResources';
import Guarantees from './components/Guarantees';
import CTABanner from './components/CTABanner';
import Testimonials from './components/Testimonials';
import BlogPreview from './components/BlogPreview';
import AreasServed from './components/AreasServed';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIRentalTools from './components/AIRentalTools';

export type ViewType = 'home' | 'about' | 'services' | 'residential' | 'commercial' | 'listings' | 'resources' | 'blog' | 'contact';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [showAIModal, setShowAIModal] = useState(false);

  const navigateTo = (view: ViewType, sectionId?: string) => {
    setCurrentView(view);
    if (sectionId) {
      // Delay slightly to allow the view transition to complete before scrolling
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Main Home Page Layout
  const HomeView = () => (
    <div className="view-transition">
      <Hero onRentalAnalysisClick={() => setShowAIModal(true)} />
      <UserPathCards onAction={() => navigateTo('resources', 'portal-section')} />
      <About />
      <Services onNavigate={navigateTo} />
      <Properties />
      <Guarantees />
      <CTABanner onAction={() => setShowAIModal(true)} />
      <Testimonials />
      <BlogPreview onNavigate={navigateTo} />
      <AreasServed />
      <Contact />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col scroll-smooth selection:bg-[#f39c12] selection:text-white">
      <Header onNavigate={navigateTo} onRentalAnalysisClick={() => setShowAIModal(true)} />
      
      <main className="flex-grow">
        {currentView === 'home' && <HomeView />}
        {currentView === 'about' && <div className="view-transition pt-12"><About /></div>}
        {currentView === 'services' && (
          <div className="view-transition">
            <Services onNavigate={navigateTo} />
            <ResidentialService />
            <CommercialManagement />
          </div>
        )}
        {currentView === 'residential' && <div className="view-transition"><ResidentialService /></div>}
        {currentView === 'commercial' && <div className="view-transition"><CommercialManagement /></div>}
        {currentView === 'listings' && <div className="view-transition"><Properties /></div>}
        {currentView === 'resources' && <div className="view-transition"><OwnerResources onNavigate={navigateTo} /></div>}
        {currentView === 'blog' && <div className="view-transition"><BlogPreview onNavigate={navigateTo} /></div>}
        {currentView === 'contact' && <div className="view-transition"><Contact /></div>}
      </main>

      <Footer onNavigate={navigateTo} />

      {showAIModal && (
        <AIRentalTools onClose={() => setShowAIModal(false)} />
      )}
    </div>
  );
};

export default App;