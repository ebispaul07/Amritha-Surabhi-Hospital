import React from 'react';
import { motion } from 'framer-motion';
import { Phone, CalendarCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent border border-accent/40 text-sm font-semibold tracking-widest mb-6 uppercase">
            Healing that feels like home
          </span>
          
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
            Natural Healing <br />
            <span className="text-accent">Rooted in Tradition</span>
          </h1>
          
          <p className="text-lg md:text-xl text-secondary mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experience authentic Ayurveda & Siddha treatments with compassionate care and 24/7 support at our peaceful healing sanctuary.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#booking" className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              <CalendarCheck size={20} className="group-hover:rotate-12 transition-transform" />
              Book Appointment
            </a>
            <a href="tel:09442707317" className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/50 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              <Phone size={20} className="group-hover:animate-pulse" />
              Call 094427 07317
            </a>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col items-center">
            <span className="text-accent text-2xl font-bold font-heading mb-1">⭐ 4.6</span>
            <span className="text-white/90 text-sm font-medium">Highly Rated Care</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col items-center">
            <span className="text-accent text-2xl font-bold font-heading mb-1">24/7</span>
            <span className="text-white/90 text-sm font-medium">Always Open</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col items-center">
            <span className="text-accent text-2xl font-bold font-heading mb-1">🌿</span>
            <span className="text-white/90 text-sm font-medium">Holistic Treatments</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
