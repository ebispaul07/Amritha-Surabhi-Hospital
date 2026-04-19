import React from 'react';
import { motion } from 'framer-motion';
import { Phone, CalendarCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: '5rem', paddingBottom: '2rem' }}
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1920&q=100')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-4xl"
        >
          {/* Eyebrow Tag */}
          <span className="inline-block py-1.5 px-4 rounded-full bg-accent/20 text-accent border border-accent/40 text-[10px] sm:text-xs font-bold tracking-[0.2em] mb-5 uppercase backdrop-blur-sm">
            Healing that feels like home
          </span>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-white mb-5 sm:mb-7 leading-[1.1]"
            style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}
          >
            Natural Healing <br />
            <span className="text-accent" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              Rooted in Tradition
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/85 mb-8 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed px-2">
            Experience authentic Ayurveda &amp; Siddha treatments with compassionate care and 24/7 support at our peaceful healing sanctuary.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-accent text-primary px-8 sm:px-10 py-4 rounded-full font-bold text-base lg:text-lg hover:bg-white transition-all shadow-xl hover:shadow-2xl"
            >
              <CalendarCheck size={20} className="group-hover:rotate-12 transition-transform" />
              Book Appointment
            </motion.a>
            <motion.a
              href="tel:09442707317"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 sm:px-10 py-4 rounded-full font-bold text-base lg:text-lg hover:bg-white hover:text-primary transition-all shadow-lg hover:shadow-xl"
            >
              <Phone size={20} className="group-hover:animate-pulse" />
              Call 094427 07317
            </motion.a>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="w-full max-w-3xl px-4 mt-10 sm:mt-14 lg:mt-16 grid grid-cols-3 gap-3 sm:gap-5"
        >
          {[
            { label: '4.6 ⭐', sub: 'Highly Rated' },
            { label: '24/7', sub: 'Support' },
            { label: '🌿', sub: 'Holistic Healing' },
          ].map((badge, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.15)' }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-5 border border-white/20 flex flex-col items-center justify-center"
            >
              <span className="text-accent text-lg sm:text-2xl font-bold font-heading leading-tight">{badge.label}</span>
              <span className="text-white/85 text-[9px] sm:text-xs font-semibold uppercase tracking-wider mt-0.5 text-center">{badge.sub}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
