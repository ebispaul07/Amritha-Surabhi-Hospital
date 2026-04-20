import React from 'react';
import { motion } from 'framer-motion';
import useTouchHover from '../hooks/useTouchHover';

import img1 from '../assets/gallery/gate.jpg';
import img2 from '../assets/gallery/staff.jpg';
import img3 from '../assets/gallery/wound-care.jpg';
import img4 from '../assets/gallery/lab-clinical.jpg';
import img5 from '../assets/gallery/ward.jpg';
import img6 from '../assets/gallery/herbs.jpg';

const images = [
  { url: img1, title: 'Hospital Entrance' },
  { url: img2, title: 'Our Dedicated Medical Team' },
  { url: img3, title: 'Specialized Ayurvedic Treatments' },
  { url: img4, title: 'Advanced Clinical Laboratory' },
  { url: img5, title: 'Compassionate Patient Care' },
  { url: img6, title: 'Authentic Ayurvedic Medicines' },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemAnim = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Individual gallery card with pointer-event hover
const GalleryCard = ({ img }) => {
  const { isHovered, hoverProps } = useTouchHover();

  return (
    <motion.div
      variants={itemAnim}
      animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...hoverProps}
      className="relative overflow-hidden rounded-2xl aspect-[4/3] shadow-md cursor-pointer"
    >
      <img
        src={img.url}
        alt={img.title}
        className="w-full h-full object-cover transition-transform duration-700"
        style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
      />
      {/* Overlay — always visible on mobile, animates on hover */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent flex items-end transition-opacity duration-300"
        style={{ opacity: isHovered ? 1 : 0 }}
      >
        <h3
          className="text-white font-heading text-lg md:text-xl lg:text-2xl font-bold p-5 sm:p-6 transition-transform duration-300"
          style={{ transform: isHovered ? 'translateY(0)' : 'translateY(16px)' }}
        >
          {img.title}
        </h3>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-accent inline-block"></span>
            <span className="uppercase text-primary font-bold tracking-widest text-sm">Our Surroundings</span>
            <span className="h-[2px] w-8 bg-accent inline-block"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color tracking-tight">
            A Glimpse of Our Sanctuary
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the calm interiors and authentic Ayurvedic treatment facilities that await you.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {images.map((img, index) => (
            <GalleryCard key={index} img={img} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
