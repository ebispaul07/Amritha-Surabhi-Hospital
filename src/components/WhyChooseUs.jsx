import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Home, Leaf, HeartHandshake, Clock } from 'lucide-react';

const reasons = [
  {
    title: 'Experienced Doctors',
    description: 'Expert practitioners with decades of deep traditional knowledge.',
    icon: <UserCheck className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: 'Homely Atmosphere',
    description: 'A comforting environment that feels like home, promoting faster recovery.',
    icon: <Home className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: 'Natural Treatments',
    description: '100% natural and side-effect-free Ayurvedic & Siddha therapies.',
    icon: <Leaf className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: 'Personalized Care',
    description: 'Individual attention focused on root causes rather than symptoms.',
    icon: <HeartHandshake className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: '24/7 Availability',
    description: 'Round-the-clock doctor availability and emergency care support.',
    icon: <Clock className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-primary w-full">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-fixed bg-center bg-no-repeat opacity-20 mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80')`,
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[2px] w-12 bg-accent inline-block"></span>
              <span className="uppercase text-accent font-bold tracking-widest text-sm">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Healing That <br /> <span className="text-accent">Feels Like Home</span>
            </h2>
            <p className="text-lg text-secondary/90 mb-8 leading-relaxed font-light">
              We stand apart by offering a trusted, traditional healing sanctuary. Your comfort, care, and long-term vitality are our highest priorities.
            </p>
            <a href="#booking" className="inline-block bg-accent text-primary rounded-full px-8 py-3.5 font-bold hover:bg-white transition-colors shadow-xl hover:shadow-2xl">
              Schedule Your Visit
            </a>
          </motion.div>

          {/* Grid of Advantages */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {reasons.map((reason, index) => (
              <div key={index} className="group bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <div className="flex-shrink-0 mb-4 bg-white/20 group-hover:bg-secondary w-16 h-16 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-transparent transition-colors">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-primary mb-2 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-secondary/70 group-hover:text-gray-600 leading-relaxed text-sm transition-colors">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
