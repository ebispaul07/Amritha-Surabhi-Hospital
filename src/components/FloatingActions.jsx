import React from 'react';
import { Phone, MessageCircle, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingActions = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Call Button */}
      <motion.a
        href="tel:09442707317"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="w-10 h-10 md:w-14 md:h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 relative group"
        aria-label="Call Now"
      >
        <Phone size={22} className="md:w-6 md:h-6" />
        {/* Tooltip (Desktop Only) */}
        <span className="hidden lg:block absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
          Call Us
        </span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/919442707317"
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="w-10 h-10 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 relative group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} className="md:w-6 md:h-6" />
        <span className="hidden lg:block absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
          WhatsApp Chat
        </span>
      </motion.a>

      {/* Book Appointment Button */}
      <motion.a
        href="#booking"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="w-10 h-10 md:w-14 md:h-14 bg-accent text-primary rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 relative group"
        aria-label="Book Appointment"
      >
        <CalendarClock size={22} className="md:w-6 md:h-6" />
        <span className="hidden lg:block absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
          Book Appointment
        </span>
      </motion.a>
    </div>
  );
};

export default FloatingActions;
