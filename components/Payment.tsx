import React from 'react';
import { ContentData } from '../types';
import { PHONE_PRIMARY } from '../constants';

interface PaymentProps {
  content: ContentData['payment'];
}

const Payment: React.FC<PaymentProps> = ({ content }) => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">{content.title}</h2>
        
        <div className="bg-purple-50 rounded-2xl p-8 border border-purple-100 flex flex-col items-center shadow-inner">
           {/* PhonePe Logo Placeholder */}
           <div className="bg-purple-600 text-white font-bold rounded-full w-16 h-16 flex items-center justify-center text-2xl mb-4 shadow-lg">
             Pe
           </div>
           
           <h3 className="text-xl font-semibold text-purple-900 mb-2">{content.method}</h3>
           <p className="text-gray-600 mb-4">{content.instruction}</p>
           
           <div className="bg-white px-6 py-3 rounded-lg border-2 border-dashed border-purple-300">
             <span className="text-3xl font-mono font-bold text-gray-800 tracking-wider selection:bg-purple-200">
               {PHONE_PRIMARY}
             </span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;