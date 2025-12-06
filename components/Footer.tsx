import React from 'react';
import { ContentData } from '../types';
import { PHONE_PRIMARY, PHONE_SECONDARY } from '../constants';
import { Phone, MapPin } from 'lucide-react';

interface FooterProps {
  content: ContentData['contact'];
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12 border-t-4 border-saffron-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 font-serif">{content.title}</h2>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-saffron-500 mt-1" />
                <p className="text-lg">{content.address}</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="text-saffron-500 mt-1" />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-wide">{content.phone}</span>
                  <a href={`tel:${PHONE_PRIMARY}`} className="text-xl font-mono text-white hover:text-saffron-400 transition-colors">
                    +91 {PHONE_PRIMARY}
                  </a>
                  <a href={`tel:${PHONE_SECONDARY}`} className="text-xl font-mono text-white hover:text-saffron-400 transition-colors">
                    +91 {PHONE_SECONDARY}
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end justify-center">
            <div className="w-24 h-24 bg-saffron-600 rounded-full flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(234,88,12,0.5)] mb-4">
               🕉️
            </div>
            <p className="text-sm text-gray-500 text-center md:text-right">
              &copy; {new Date().getFullYear()} Sri Durga Jyothishyalayam.<br/>All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;