import React, { useState } from 'react';
import { Phone, CalendarClock, Share2, X } from 'lucide-react';
import { FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useTouchHover from '../hooks/useTouchHover';

const springTransition = { type: 'spring', stiffness: 400, damping: 17 };

// Floating button with tooltip that works on both hover and touch
const FloatBtn = ({ href, target, rel, ariaLabel, bgClass, delay, children, tooltip, onClick }) => {
  const { isHovered, hoverProps } = useTouchHover();

  const isButton = !!onClick;
  const Component = isButton ? motion.button : motion.a;

  return (
    <Component
      href={!isButton ? href : undefined}
      target={!isButton ? target : undefined}
      rel={!isButton ? rel : undefined}
      onClick={onClick}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ ...springTransition, delay }}
      {...hoverProps}
      className={`w-10 h-10 md:w-14 md:h-14 ${bgClass} text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 relative outline-none`}
      aria-label={ariaLabel}
    >
      {children}
      {/* Tooltip — visible on hover for all devices */}
      <span
        className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-4 py-1.5 rounded-full whitespace-nowrap pointer-events-none shadow-lg border border-white/10 transition-all duration-200"
        style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? 'translateX(0)' : 'translateX(6px)' }}
      >
        {tooltip}
      </span>
    </Component>
  );
};

const FloatingActions = () => {
  const navigate = useNavigate();
  const [isSocialOpen, setIsSocialOpen] = useState(false);

  const goToBooking = () => {
    const go = () => {
      const el = document.getElementById('booking');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(go, 400);
    } else {
      go();
    }
  };

  const socialLinks = [
    { name: 'WhatsApp', icon: <FaWhatsapp size={20} />, color: 'bg-[#25D366]', href: 'https://wa.me/919442707317' },
    { name: 'WA Community', icon: <FaWhatsapp size={20} />, color: 'bg-[#128C7E]', href: 'https://chat.whatsapp.com/Go46peHh0ZsKvnetBZV7jh' },
    { name: 'Facebook', icon: <FaFacebook size={20} />, color: 'bg-[#1877F2]', href: 'https://www.facebook.com/amrithasurabhi/' },
    { name: 'Instagram', icon: <FaInstagram size={20} />, color: 'bg-[#E4405F]', href: 'https://www.instagram.com/amrithasurabhihospital/' },
    { name: 'Twitter (X)', icon: <FaTwitter size={20} />, color: 'bg-black', href: 'https://x.com/AmrithaSiddha' },
    { name: 'YouTube', icon: <FaYoutube size={20} />, color: 'bg-[#FF0000]', href: 'https://www.youtube.com/@amrithasurabhihospital' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      {/* Social Media Expandable Button */}
      <div className="relative flex flex-col items-center justify-center w-10 md:w-14 h-10 md:h-14">
        <AnimatePresence>
          {isSocialOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 overflow-hidden origin-bottom"
            >
              <div className="flex flex-col items-center gap-2 mb-3 px-3 pt-3 pb-1">
                {socialLinks.map((social, index) => (
                  <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  transition={{ delay: (socialLinks.length - 1 - index) * 0.05, duration: 0.2 }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-9 h-9 md:w-11 md:h-11 ${social.color} text-white rounded-full flex items-center justify-center shadow-lg border border-white/20 group relative`}
                  aria-label={social.name}
                >
                  {social.icon}
                  {/* Mini Tooltip for each social icon */}
                  <span className="absolute right-full mr-3 bg-gray-900/90 text-white text-[10px] md:text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {social.name}
                  </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <FloatBtn
          onClick={() => setIsSocialOpen(!isSocialOpen)}
          ariaLabel="Social Media"
          bgClass={isSocialOpen ? "bg-red-500 shadow-red-500/40" : "bg-white"}
          delay={0}
          tooltip={isSocialOpen ? "Close" : "Connect with Us"}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isSocialOpen ? 90 : 0, scale: isSocialOpen ? 1.1 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex items-center justify-center w-full h-full overflow-hidden rounded-full"
          >
            {isSocialOpen ? (
              <X size={26} className="text-white" strokeWidth={2.5} />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="absolute top-1.5 left-1.5 md:top-2 md:left-2 w-[14px] h-[14px] md:w-[20px] md:h-[20px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-sm z-10 hover:z-50 transition-all duration-300 hover:scale-125"><FaWhatsapp size={10} className="md:w-3 md:h-3"/></div>
                <div className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-[14px] h-[14px] md:w-[20px] md:h-[20px] bg-[#1877F2] rounded-full flex items-center justify-center text-white shadow-sm z-20 hover:z-50 transition-all duration-300 hover:scale-125"><FaFacebook size={10} className="md:w-3 md:h-3"/></div>
                <div className="absolute bottom-1.5 left-1.5 md:bottom-2 md:left-2 w-[14px] h-[14px] md:w-[20px] md:h-[20px] bg-[#E4405F] rounded-full flex items-center justify-center text-white shadow-sm z-30 hover:z-50 transition-all duration-300 hover:scale-125"><FaInstagram size={10} className="md:w-3 md:h-3"/></div>
                <div className="absolute bottom-1.5 right-1.5 md:bottom-2 md:right-2 w-[14px] h-[14px] md:w-[20px] md:h-[20px] bg-black rounded-full flex items-center justify-center text-white shadow-sm z-40 hover:z-50 transition-all duration-300 hover:scale-125"><FaTwitter size={10} className="md:w-3 md:h-3"/></div>
              </div>
            )}
          </motion.div>
        </FloatBtn>
      </div>

      <FloatBtn
        href="tel:09442707317"
        ariaLabel="Call Now"
        bgClass="bg-primary"
        delay={0.1}
        tooltip="Call Us"
      >
        <Phone size={22} className="md:w-6 md:h-6" />
      </FloatBtn>

      <FloatBtn
        onClick={goToBooking}
        ariaLabel="Book Appointment"
        bgClass="bg-accent"
        delay={0.2}
        tooltip="Book Now"
      >
        <CalendarClock size={22} className="md:w-6 md:h-6" />
      </FloatBtn>
    </div>
  );
};

export default FloatingActions;
