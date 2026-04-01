import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Split */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative group"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-3xl translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80" 
              alt="Ayurvedic Treatment Room" 
              className="relative z-10 w-full rounded-3xl object-cover shadow-2xl h-[500px]"
            />
            {/* Highlight Box Floating Over Image */}
            <div className="absolute -bottom-8 -left-4 lg:-left-8 z-20 bg-secondary px-8 py-6 rounded-2xl shadow-xl w-[90%] md:w-[80%] border-l-4 border-accent">
              <p className="text-xl font-heading text-primary font-bold italic leading-relaxed">
                "We treat patients like family, not just cases."
              </p>
            </div>
          </motion.div>

          {/* Text Split */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 mt-12 lg:mt-0"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[2px] w-12 bg-accent inline-block"></span>
              <span className="uppercase text-primary font-bold tracking-widest text-sm">Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color mb-8 leading-tight">
              A Legacy of Healing & Compassionate Care
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Amritha Surabhi Ayurvedha, Siddha Hospital, we believe that true wellness comes from a balance of body, mind, and spirit. Located in the serene surroundings of Kollamkode, Kanyakumari, our hospital is more than a medical facility—it is a sanctuary for holistic healing.
            </p>
            
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our highly experienced doctors take the time to listen deeply, ensuring personalized Ayurvedic and Siddha treatments. With a homely, peaceful environment, we promise natural recovery without harsh side effects.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-accent/20 p-1.5 rounded-full text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="text-text-color font-medium">Experienced Doctors</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-accent/20 p-1.5 rounded-full text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="text-text-color font-medium">Personalized Treatment</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-accent/20 p-1.5 rounded-full text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="text-text-color font-medium">Peaceful Environment</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-accent/20 p-1.5 rounded-full text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="text-text-color font-medium">Authentic Medicine</span>
              </li>
            </ul>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
