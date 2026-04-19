import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const LocationContact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color tracking-tight">
            Find Us Here
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Conveniently located to provide you with a peaceful healing environment.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          
          {/* Contact Details Grid */}
          <div className="w-full lg:w-1/3 p-10 bg-primary text-white flex flex-col justify-center">
            <h3 className="text-3xl font-heading font-bold mb-8">Contact Info</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-accent/20 p-3 rounded-xl text-accent mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 font-heading">Our Address</h4>
                  <p className="text-white/80 leading-relaxed">
                    Amritha Surabhi Ayurvedha,<br />
                    Siddha Hospital,<br />
                    Kollamkode, Kanyakumari,<br />
                    Tamil Nadu
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/20 p-3 rounded-xl text-accent mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 font-heading">Call Us</h4>
                  <motion.a 
                    href="tel:09442707317" 
                    whileTap={{ scale: 0.95 }}
                    className="text-white/80 hover:text-accent transition-colors block text-xl"
                  >
                    094427 07317
                  </motion.a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/20 p-3 rounded-xl text-accent mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 font-heading">Working Hours</h4>
                  <span className="inline-block bg-accent text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Open 24 Hours
                  </span>
                  <p className="mt-2 text-white/80 text-sm">Always available for emergencies.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map Embed */}
          <div className="w-full lg:w-2/3 h-[400px] lg:h-auto min-h-[400px]">
            <iframe 
              src="https://maps.google.com/maps?q=Amritha+Surabhi+Ayurvedha,+Siddha+Hospital,+Kollamkode,+Kanyakumari,+Tamil+Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Hospital Location"
              className="w-full h-full grayscale-[20%] contrast-125"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationContact;
