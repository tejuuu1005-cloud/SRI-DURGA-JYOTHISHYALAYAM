import React, { useState } from 'react';
import { ContentData } from '../types';
import { Calendar, Phone } from 'lucide-react';
import { PHONE_PRIMARY } from '../constants';

interface BookingProps {
  content: ContentData['booking'];
}

const Booking: React.FC<BookingProps> = ({ content }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    service: content.serviceOptions[0],
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate data processing
    setTimeout(() => {
        // Construct WhatsApp Message
        const message = `Hello, I would like to book a slot.\nName: ${formData.name}\nService: ${formData.service}\nDate: ${formData.date}\nPhone: ${formData.phone}`;
        const whatsappUrl = `https://wa.me/91${PHONE_PRIMARY}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', date: '', service: content.serviceOptions[0] });
    }, 1500);
  };

  return (
    <section id="booking" className="py-16 bg-gradient-to-br from-saffron-100 to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-saffron-200">
          <div className="bg-saffron-700 p-6 text-white text-center">
             <Calendar className="w-10 h-10 mx-auto mb-2" />
             <h2 className="text-2xl font-bold">{content.title}</h2>
          </div>
          
          <div className="p-6 md:p-10">
            {isSubmitted ? (
              <div className="text-center py-10">
                <div className="text-green-500 text-5xl mb-4">✓</div>
                <h3 className="text-xl font-bold text-gray-800">{content.form.success}</h3>
                <p className="text-gray-500 mt-2">Redirecting to WhatsApp...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.form.name}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.form.phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.form.serviceType}</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-colors bg-white"
                    >
                      {content.serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{content.form.date}</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-saffron-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-saffron-700 transition-colors shadow-md flex items-center justify-center gap-2"
                >
                   <span>{content.form.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;