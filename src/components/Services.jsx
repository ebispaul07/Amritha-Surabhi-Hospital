import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useTouchHover from '../hooks/useTouchHover';
import { specialties } from '../data/specialties';

// ── Animations ────────────────────────────────────────────────────────────────
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
};

// ── Card ──────────────────────────────────────────────────────────────────────
const ServiceCard = ({ specialty }) => {
  const { isHovered, hoverProps } = useTouchHover();
  const navigate = useNavigate();

  const handleClick = () => navigate(`/specialty/${specialty.id}`);

  return (
    <motion.div
      variants={itemAnim}
      animate={isHovered ? { y: -8 } : { y: 0 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      {...hoverProps}
      onClick={handleClick}
      className="relative bg-white rounded-3xl p-7 shadow-sm border border-gray-100 overflow-hidden flex flex-col cursor-pointer group"
      style={{
        boxShadow: isHovered
          ? `0 25px 50px -12px ${specialty.color}35`
          : '0 2px 12px rgba(0,0,0,0.06)',
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`Learn more about ${specialty.title}`}
    >
      {/* Colour fill on hover */}
      <div
        className="absolute inset-0 z-0 transition-transform duration-500 ease-in-out"
        style={{
          background: `linear-gradient(135deg, ${specialty.color}ee 0%, ${specialty.color}bb 100%)`,
          transform: isHovered ? 'translateY(0%)' : 'translateY(105%)',
        }}
      />

      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl z-10 transition-opacity duration-300"
        style={{ backgroundColor: specialty.color, opacity: isHovered ? 0 : 1 }}
      />

      {/* Icon circle */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl relative z-10 transition-colors duration-400 flex-shrink-0"
        style={{
          backgroundColor: isHovered ? 'rgba(255,255,255,0.18)' : `${specialty.color}15`,
        }}
      >
        {specialty.icon}
      </div>

      {/* Title */}
      <h3
        className="text-lg font-heading font-bold mb-2.5 relative z-10 transition-colors duration-300 leading-snug"
        style={{ color: isHovered ? '#fff' : '#1a2e2b' }}
      >
        {specialty.title}
      </h3>

      {/* Short description */}
      <p
        className="text-sm leading-relaxed relative z-10 transition-colors duration-300 flex-grow"
        style={{ color: isHovered ? 'rgba(255,255,255,0.82)' : '#6b7280' }}
      >
        {specialty.shortDesc}
      </p>

      {/* Learn more */}
      <div
        className="mt-6 flex items-center gap-2 text-sm font-bold relative z-10 transition-all duration-300"
        style={{
          color: isHovered ? '#fff' : specialty.color,
          opacity: 1,
          transform: isHovered ? 'translateX(0)' : 'translateX(-4px)',
        }}
      >
        Learn More
        <ArrowRight
          size={16}
          className="transition-transform duration-300"
          style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)' }}
        />
      </div>
    </motion.div>
  );
};

// ── Section ───────────────────────────────────────────────────────────────────
const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[2px] w-8 bg-accent inline-block" />
            <span className="uppercase text-primary font-bold tracking-widest text-xs">Our Specialties</span>
            <span className="h-[2px] w-8 bg-accent inline-block" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color tracking-tight">
            Holistic Healing Services
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Experience our authentic range of treatments designed to heal the root cause, not just the symptoms.
          </p>
        </div>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {specialties.map((specialty) => (
            <ServiceCard key={specialty.id} specialty={specialty} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
