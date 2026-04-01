import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Lakshmi N.',
    review: 'Doctors listen patiently and provide the best treatment. My knee pain has significantly reduced after just a few weeks of therapy.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rajendran M.',
    review: 'Feels like home, very caring staff. The environment itself is half the cure, so peaceful and well maintained. Highly recommend!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Anitha S.',
    review: 'Peaceful atmosphere and excellent care. The Ayurvedic detox treatment gave me my energy back. A truly transformative experience.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Texture Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed opacity-10 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80')`,
        }}
      ></div>
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-20 blur-[100px] rounded-full bg-accent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-20 blur-[100px] rounded-full bg-white pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="h-[2px] w-8 bg-accent inline-block"></span>
          <span className="uppercase text-accent font-bold tracking-widest text-sm">Patient Stories</span>
          <span className="h-[2px] w-8 bg-accent inline-block"></span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 leading-tight">
          What Our Patients Say
        </h2>

        <div className="max-w-3xl mx-auto relative min-h-[300px] flex items-center justify-center">
          <Quote className="absolute top-0 left-1/2 -translate-x-1/2 text-white/5 w-40 h-40" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl w-full"
            >
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-accent fill-accent shadow-sm" />
                ))}
              </div>
              <p className="text-xl md:text-3xl font-heading font-medium leading-relaxed mb-8 italic text-white/90">
                "{testimonials[current].review}"
              </p>
              <div>
                <span className="block font-bold text-lg text-accent uppercase tracking-wide">
                  — {testimonials[current].name}
                </span>
                <span className="block mt-1 text-sm text-secondary/60">Verified Patient</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-12 gap-3 relative z-20">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-300 ${current === index ? 'w-10 bg-accent' : 'w-3 bg-white/30 hover:bg-white/50'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
