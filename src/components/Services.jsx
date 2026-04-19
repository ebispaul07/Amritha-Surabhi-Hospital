import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Activity, Droplet, Wind, HeartPulse, Pill } from 'lucide-react';

const services = [
  {
    title: 'Ayurvedic Treatments',
    description: 'Traditional healing methods focusing on balancing the body\'s doshas for holistic wellbeing.',
    icon: <Leaf className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
  },
  {
    title: 'Siddha Medicine',
    description: 'Ancient therapeutic practices native to Tamil Nadu, emphasizing natural cures and dietary adjustments.',
    icon: <HeartPulse className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
  },
  {
    title: 'Pain Management Therapies',
    description: 'Specialized natural therapies to alleviate chronic joint, muscle, and nerve pain.',
    icon: <Activity className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
  },
  {
    title: 'Detox & Rejuvenation',
    description: 'Panchakarma and other cleansing therapies to remove toxins and restore vitality.',
    icon: <Droplet className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
  },
  {
    title: 'Stress & Lifestyle Disorders',
    description: 'Customized treatments for modern ailments like anxiety, insomnia, and metabolic issues.',
    icon: <Wind className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
  },
  {
    title: 'Herbal Medicines',
    description: 'In-house formulated herbal remedies combining pure and authentic natural ingredients.',
    icon: <Pill className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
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
            <motion.div
              key={index}
              variants={itemAnim}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden flex flex-col items-start cursor-pointer"
            >
              {/* Background fill on hover (Desktop only) */}
              <div className="absolute inset-0 bg-primary translate-y-[100%] lg:group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>

              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 relative z-10 lg:group-hover:bg-white/20 transition-colors duration-300">
                {service.icon}
              </div>

              <h3 className="text-xl font-heading font-bold text-text-color mb-3 relative z-10 lg:group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed relative z-10 lg:group-hover:text-white/80 transition-colors duration-300 flex-grow">
                {service.description}
              </p>

              <div className="mt-8 flex items-center text-primary font-semibold text-sm lg:group-hover:text-accent transition-colors duration-300 relative z-10 lg:opacity-0 lg:group-hover:opacity-100 lg:-translate-y-2 lg:group-hover:translate-y-0 text-left">
                Learn More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
