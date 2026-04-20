import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Activity, Droplet, Wind, HeartPulse, Pill } from 'lucide-react';
import useTouchHover from '../hooks/useTouchHover';

const services = [
  {
    title: 'Ayurvedic Treatments',
    description: 'Traditional healing methods focusing on balancing the body\'s doshas for holistic wellbeing.',
    icon: Leaf,
  },
  {
    title: 'Siddha Medicine',
    description: 'Ancient therapeutic practices native to Tamil Nadu, emphasizing natural cures and dietary adjustments.',
    icon: HeartPulse,
  },
  {
    title: 'Pain Management Therapies',
    description: 'Specialized natural therapies to alleviate chronic joint, muscle, and nerve pain.',
    icon: Activity,
  },
  {
    title: 'Detox & Rejuvenation',
    description: 'Panchakarma and other cleansing therapies to remove toxins and restore vitality.',
    icon: Droplet,
  },
  {
    title: 'Stress & Lifestyle Disorders',
    description: 'Customized treatments for modern ailments like anxiety, insomnia, and metabolic issues.',
    icon: Wind,
  },
  {
    title: 'Herbal Medicines',
    description: 'In-house formulated herbal remedies combining pure and authentic natural ingredients.',
    icon: Pill,
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemAnim = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

// Individual card with unified pointer-event hover
const ServiceCard = ({ service }) => {
  const { isHovered, hoverProps } = useTouchHover();
  const IconComponent = service.icon;

  return (
    <motion.div
      variants={itemAnim}
      animate={isHovered ? { y: -10 } : { y: 0 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...hoverProps}
      className="relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 overflow-hidden flex flex-col items-start cursor-pointer"
      style={{ boxShadow: isHovered ? '0 25px 50px -12px rgba(0,0,0,0.25)' : undefined }}
    >
      {/* Background fill on hover */}
      <div
        className="absolute inset-0 bg-primary transition-transform duration-500 ease-in-out z-0"
        style={{ transform: isHovered ? 'translateY(0%)' : 'translateY(100%)' }}
      />

      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10 transition-colors duration-300"
        style={{ backgroundColor: isHovered ? 'rgba(255,255,255,0.2)' : 'var(--color-secondary, #f0f9f6)' }}
      >
        <IconComponent
          className="w-8 h-8 transition-colors duration-300"
          style={{ color: isHovered ? '#fff' : 'var(--color-primary, #1F5D4E)' }}
        />
      </div>

      <h3
        className="text-xl font-heading font-bold mb-3 relative z-10 transition-colors duration-300"
        style={{ color: isHovered ? '#fff' : 'var(--color-text, #1a2e2b)' }}
      >
        {service.title}
      </h3>

      <p
        className="leading-relaxed relative z-10 transition-colors duration-300 flex-grow"
        style={{ color: isHovered ? 'rgba(255,255,255,0.8)' : '#4b5563' }}
      >
        {service.description}
      </p>

      <div
        className="mt-8 flex items-center font-semibold text-sm relative z-10 transition-all duration-300"
        style={{
          color: isHovered ? 'var(--color-accent, #C9A84C)' : 'var(--color-primary, #1F5D4E)',
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translateY(0)' : 'translateY(-8px)',
        }}
      >
        Learn More
        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-accent inline-block"></span>
            <span className="uppercase text-primary font-bold tracking-widest text-sm">Our Specialties</span>
            <span className="h-[2px] w-8 bg-accent inline-block"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color tracking-tight">
            Holistic Healing Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Experience our authentic range of treatments designed to heal the root cause, not just the symptoms.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
