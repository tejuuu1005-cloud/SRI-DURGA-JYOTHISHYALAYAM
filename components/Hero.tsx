import React from 'react';
import { ContentData } from '../types';
import { Sun, Moon } from 'lucide-react';

interface HeroProps {
  content: ContentData['hero'];
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ content, onCtaClick }) => {
  return (
    <div className="relative bg-gradient-to-b from-saffron-900 via-saffron-800 to-saffron-700 text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <div className="absolute top-10 left-10 transform rotate-45 text-9xl">🕉️</div>
         <div className="absolute bottom-10 right-10 transform -rotate-12 text-9xl">☸️</div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="flex justify-center items-center space-x-4 mb-6 text-saffron-300">
           <Sun className="w-8 h-8 animate-pulse" />
           <Moon className="w-8 h-8" />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-saffron-100 to-yellow-200 drop-shadow-md">
          {content.title}
        </h1>
        
        <p className="text-xl md:text-2xl text-saffron-100 mb-8 font-light">
          {content.subtitle}
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 max-w-3xl mx-auto border border-saffron-500/30">
          <div className="flex flex-col items-center">
             {/* Priest Image Placeholder */}
             <div className="w-32 h-32 rounded-full border-4 border-saffron-400 overflow-hidden mb-4 shadow-lg bg-saffron-200">
                <img 
                  src="https://picsum.photos/200/200?grayscale" 
                  alt="Priest" 
                  className="w-full h-full object-cover"
                />
             </div>
             <h2 className="text-2xl font-semibold text-yellow-300 mb-1">
               {content.priestName}
             </h2>
             <p className="text-saffron-100 text-sm md:text-base font-medium">
               {content.qualifications}
             </p>
          </div>
        </div>

        <div className="mt-10">
          <button
            onClick={onCtaClick}
            className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-yellow-300"
          >
            {content.cta}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;