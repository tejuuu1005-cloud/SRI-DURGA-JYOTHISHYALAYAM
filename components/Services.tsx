import React from 'react';
import { ContentData } from '../types';
import { Star, Home, Scroll, Flame } from 'lucide-react';

interface ServicesProps {
  content: ContentData['services'];
}

const iconMap = {
  Star: Star,
  Home: Home,
  Scroll: Scroll,
  Flame: Flame,
};

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <section id="services" className="py-16 bg-saffron-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-saffron-900 font-serif border-b-4 border-saffron-500 inline-block pb-2">
            {content.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.list.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div 
                key={service.id} 
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-saffron-500 flex flex-col items-center text-center group"
              >
                <div className="bg-saffron-100 p-4 rounded-full mb-4 text-saffron-700 group-hover:bg-saffron-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;