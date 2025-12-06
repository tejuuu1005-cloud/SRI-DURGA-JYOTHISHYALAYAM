import React from 'react';
import { ContentData } from '../types';
import { MapPin, Bus } from 'lucide-react';

interface ToursProps {
  content: ContentData['tours'];
}

const Tours: React.FC<ToursProps> = ({ content }) => {
  return (
    <section id="tours" className="py-16 bg-white relative">
       {/* Background decorative image */}
      <div className="absolute inset-0 z-0 opacity-5">
         <img src="https://picsum.photos/1920/1080?blur=10" className="w-full h-full object-cover" alt="background"/>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-2">
             <Bus className="w-10 h-10 text-saffron-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-saffron-900 font-serif mb-4">
            {content.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>

        <div className="bg-saffron-50 rounded-2xl p-8 border border-saffron-200 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.places.map((place, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm">
                <MapPin className="text-red-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-lg font-medium text-gray-800">{place}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-8 text-center">
             <div className="inline-block bg-green-100 text-green-800 px-6 py-2 rounded-full font-semibold border border-green-200">
               🚗 Comfortable A/C Travel & Accommodation Provided
             </div>
        </div>
      </div>
    </section>
  );
};

export default Tours;