import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa';
import useTouchHover from '../hooks/useTouchHover';

const videos = [
  {
    id: '_7RGfTxbnW0',
    title: 'ഞണ്ട് കഴിച്ചാൽ മരിക്കുമൊ ?',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/_7RGfTxbnW0/maxresdefault.jpg',
  },
  {
    id: 'Gx50KSfiy4g',
    title: 'ഫ്രിഡ്ജിൽ സൂക്ഷിക്കുന്ന ഭക്ഷണം കഴിച്ചാൽ മരിക്കുമൊ',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/Gx50KSfiy4g/maxresdefault.jpg',
  },
  {
    id: '1GYjGjFacDU',
    title: 'മാതാപിതാക്കൾ തീർച്ചയായും കാണുക',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/1GYjGjFacDU/maxresdefault.jpg',
  },
  {
    id: 'mzMUr8PpgPY',
    title: 'തുട ഇടുക്കുകളിലും ചൊറിച്ചിലുണ്ടൊ ?',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/mzMUr8PpgPY/maxresdefault.jpg',
  },
  {
    id: 'XJcTEVyWGxs',
    title: 'ആരോഗ്യം പഠിപ്പിക്കുന്നവർക്ക് തന്നെ ആരോഗ്യം നഷ്ടപ്പെടുന്നത് എന്തുകൊണ്ട് ❓',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/XJcTEVyWGxs/maxresdefault.jpg',
  },
  {
    id: 'vUu1EgpyDCU',
    title: 'Ganesh, Cool, Pan Parag ഉപയോഗിക്കുന്നവരുടെ ശ്രദ്ധക്ക്',
    author: 'Dr. Saritha Prem',
    thumbnail: 'https://img.youtube.com/vi/vUu1EgpyDCU/maxresdefault.jpg',
  }
];

// Individual video card with pointer-event hover for touch support
const VideoCard = ({ video, index, onPlay }) => {
  const { isHovered, hoverProps } = useTouchHover();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 50 }}
      whileInView={{ opacity: 1, scale: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      animate={isHovered ? { y: -10 } : { y: 0 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onPlay(video)}
      {...hoverProps}
      className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] lg:w-[420px] snap-center cursor-pointer"
    >
      <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-6">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
        />
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{ backgroundColor: isHovered ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.4)' }}
        />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: isHovered ? 1.25 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-16 h-16 bg-accent text-primary rounded-full flex items-center justify-center shadow-lg shadow-accent/20"
          >
            <Play fill="currentColor" size={24} className="ml-1" />
          </motion.div>
        </div>

        <div className="absolute top-4 left-4">
          <span className="bg-primary/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 rounded-full border border-white/10">
            Educational
          </span>
        </div>
      </div>

      <div className="px-2">
        <h3
          className="text-lg md:text-xl font-heading font-bold mb-2 line-clamp-2 leading-snug transition-colors duration-300"
          style={{ color: isHovered ? 'var(--color-accent, #C9A84C)' : '#fff' }}
        >
          {video.title}
        </h3>
        <div className="flex items-center gap-2 text-white/50 text-xs sm:text-sm">
          <span className="w-6 h-[1px] bg-accent/50"></span>
          <span>{video.author}</span>
        </div>
      </div>
    </motion.div>
  );
};

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const openVideo = (video) => {
    setSelectedVideo(video);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="videos" className="py-24 relative overflow-hidden bg-primary text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="h-[1px] w-12 bg-accent opacity-50"></span>
            <FaYoutube className="text-accent" size={24} />
            <span className="uppercase text-accent font-bold tracking-[0.3em] text-xs">Clinical Wisdom</span>
            <span className="h-[1px] w-12 bg-accent opacity-50"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-8 leading-tight italic"
          >
            "True healing begins <br /> <span className="text-accent not-italic font-black">with understanding."</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Explore our collection of clinical insights and health educational journey curated by our expert specialists to guide you towards a healthier lifestyle.
          </motion.p>
        </div>

        {/* Video Horizontal Scroller */}
        <div className="relative">
          <motion.div
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory no-scrollbar px-2"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {videos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                index={index}
                onPlay={openVideo}
              />
            ))}
          </motion.div>
        </div>

        {/* Channel Link */}
        <div className="flex justify-center mt-12">
          <motion.a
            href="https://www.youtube.com/@amrithasurabhihospital"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-full text-white font-bold hover:bg-white hover:text-primary transition-all shadow-xl text-sm sm:text-base"
          >
            <FaYoutube size={20} className="text-red-500" />
            Visit Our YouTube Channel
          </motion.a>
        </div>
      </div>

      {/* Video Modal Popup */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeVideo}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(37,211,102,0.1)] border border-white/10"
            >
              <button
                onClick={closeVideo}
                className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
              >
                <X size={24} />
              </button>

              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoGallery;
