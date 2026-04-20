import React from 'react';
import { Phone, MessageCircle, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';
import useTouchHover from '../hooks/useTouchHover';

const springTransition = { type: 'spring', stiffness: 400, damping: 17 };

// Floating button with tooltip that works on both hover and touch
const FloatBtn = ({ href, target, rel, ariaLabel, bgClass, delay, children, tooltip }) => {
  const { isHovered, hoverProps } = useTouchHover();

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ ...springTransition, delay }}
      {...hoverProps}
      className={`w-10 h-10 md:w-14 md:h-14 ${bgClass} text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 relative`}
      aria-label={ariaLabel}
    >
      {children}
      {/* Tooltip — visible on hover for all devices */}
      <span
        className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-3 py-1 rounded whitespace-nowrap pointer-events-none shadow-xl border border-white/10 transition-all duration-200"
        style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? 'translateX(0)' : 'translateX(6px)' }}
      >
        {tooltip}
      </span>
    </motion.a>
  );
};

const FloatingActions = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <FloatBtn
        href="tel:09442707317"
        ariaLabel="Call Now"
        bgClass="bg-primary"
        delay={0}
        tooltip="Call Us"
      >
        <Phone size={22} className="md:w-6 md:h-6" />
      </FloatBtn>

      <FloatBtn
        href="https://wa.me/919442707317"
        target="_blank"
        rel="noreferrer"
        ariaLabel="Chat on WhatsApp"
        bgClass="bg-[#25D366]"
        delay={0.1}
        tooltip="WhatsApp Chat"
      >
        <MessageCircle size={22} className="md:w-6 md:h-6" />
      </FloatBtn>

      <FloatBtn
        href="#booking"
        ariaLabel="Book Appointment"
        bgClass="bg-accent"
        delay={0.2}
        tooltip="Book Appointment"
      >
        <CalendarClock size={22} className="md:w-6 md:h-6" />
      </FloatBtn>
    </div>
  );
};

export default FloatingActions;
