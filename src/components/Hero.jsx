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
          backgroundImage: `url('/hero-bg.jpg.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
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
          <span className="inline-block py-1.5 px-4 rounded-full bg-accent/20 text-accent border border-accent/40 text-[10px] sm:text-xs font-bold tracking-[0.2em] mb-3 uppercase backdrop-blur-sm">
            Healing that feels like home
          </span>

          {/* Heading */}
          <h1 className="flex flex-col md:flex-row items-center justify-center md:gap-5 mb-5 sm:mb-8 leading-[1.05]">
            <motion.span
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-black text-white drop-shadow-2xl"
              style={{ textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
            >
              Amritha
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-black text-accent relative mt-[-0.15em] md:mt-0 z-10"
              style={{
                textShadow: '0 10px 40px rgba(0,0,0,0.4)',
                WebkitTextStroke: '1px rgba(255,255,255,0.1)'
              }}
            >
              Surabhi
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 1, ease: "circOut" }}
                className="absolute -bottom-2 sm:-bottom-4 left-[5%] right-[5%] h-[3px] sm:h-[5px] bg-gradient-to-r from-transparent via-accent to-transparent rounded-full origin-center"
                style={{ boxShadow: '0 0 25px rgba(201, 169, 110, 0.7)' }}
              />
            </motion.span>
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
