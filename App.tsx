import React, { useState } from 'react';
import { CONTENT } from './constants';
import { Language } from './types';
import LanguageToggle from './components/LanguageToggle';
import Hero from './components/Hero';
import Services from './components/Services';
import Tours from './components/Tours';
import Booking from './components/Booking';
import Payment from './components/Payment';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('TE'); // Default to Telugu
  const t = CONTENT[lang];

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Sticky Header */}
      <nav className="sticky top-0 z-50 bg-saffron-900/95 backdrop-blur-md text-white shadow-lg border-b border-saffron-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🕉️</span>
              <span className="font-bold text-lg hidden sm:block font-serif text-saffron-100">
                Sri Durga
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <a href="#services" className="text-saffron-100 hover:text-white transition-colors text-sm font-medium hidden md:block">
                {lang === 'EN' ? 'Services' : 'సేవలు'}
              </a>
              <a href="#tours" className="text-saffron-100 hover:text-white transition-colors text-sm font-medium hidden md:block">
                {lang === 'EN' ? 'Tours' : 'యాత్రలు'}
              </a>
              <a href="#contact" className="text-saffron-100 hover:text-white transition-colors text-sm font-medium hidden md:block">
                 {lang === 'EN' ? 'Contact' : 'సంప్రదించండి'}
              </a>
              <LanguageToggle currentLang={lang} onToggle={setLang} />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero content={t.hero} onCtaClick={scrollToBooking} />
        <Services content={t.services} />
        <Tours content={t.tours} />
        <Booking content={t.booking} />
        <Payment content={t.payment} />
      </main>

      <Footer content={t.contact} />
    </div>
  );
};

export default App;