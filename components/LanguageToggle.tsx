import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLang, onToggle }) => {
  return (
    <div className="flex bg-saffron-800 rounded-full p-1 border border-saffron-600 shadow-inner">
      <button
        onClick={() => onToggle('TE')}
        className={`px-3 py-1 rounded-full text-sm font-bold transition-colors duration-200 ${
          currentLang === 'TE'
            ? 'bg-saffron-500 text-saffron-900 shadow-sm'
            : 'text-saffron-100 hover:text-white'
        }`}
      >
        తెలుగు
      </button>
      <button
        onClick={() => onToggle('EN')}
        className={`px-3 py-1 rounded-full text-sm font-bold transition-colors duration-200 ${
          currentLang === 'EN'
            ? 'bg-saffron-500 text-saffron-900 shadow-sm'
            : 'text-saffron-100 hover:text-white'
        }`}
      >
        ENG
      </button>
    </div>
  );
};

export default LanguageToggle;