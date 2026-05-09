import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const go = () => {
      const el = document.getElementById(id);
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
  return (
    <footer className="bg-primary text-secondary pt-20 pb-8 border-t-[8px] border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1 lg:border-r border-white/10 pr-0 lg:pr-8 mb-8 lg:mb-0">
            <h2 className="font-heading text-2xl font-bold text-white mb-4">
              Amritha Surabhi
            </h2>
            <p className="text-secondary/80 text-sm leading-relaxed mb-6 font-light">
              We provide authentic Ayurveda and Siddha treatments with deeply personalized care in a peaceful, homely environment.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaFacebook size={18} />, href: 'https://www.facebook.com/amrithasurabhi/' },
                { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/amrithasurabhihospital/' },
                { icon: <FaTwitter size={18} />, href: 'https://x.com/AmrithaSiddha' }
              ].map((social, idx) => (
                <motion.a 
                  key={idx}
                  href={social.href} 
                  whileHover={{ y: -3, backgroundColor: '#C9A96E', color: '#1F5D4E' }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center transition-all shadow-md"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h3 className="font-heading font-bold text-lg mb-6 text-accent uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4 font-light text-sm">
              {[['home','Home'],['about','About Us'],['services','Treatments'],['testimonials','Patient Reviews'],['gallery','Gallery']].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => scrollToSection(id)} className="hover:text-white transition-colors flex items-center gap-2 text-left">
                    <span className="text-accent/50 text-xs">▹</span> {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-accent uppercase tracking-widest">Reach Us</h3>
            <ul className="space-y-4 font-light text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-0.5" size={16} />
                <span className="text-secondary/80">Kollamkode, Kanyakumari,<br/>Tamil Nadu</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={16} />
                <a href="tel:09442707317" className="text-secondary/80 hover:text-white transition-colors">094427 07317</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-accent shrink-0" size={16} />
                <span className="text-secondary/80">Open 24 Hours</span>
              </li>
            </ul>
          </div>

          {/* Working Hours Badge */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
            <Clock className="w-12 h-12 text-accent mb-4" />
            <h3 className="font-heading font-bold text-2xl text-white mb-2">24/7 Care</h3>
            <p className="text-sm text-secondary/70 font-light mb-6">Our doctors are always available to handle your health emergencies.</p>
            <motion.button 
              onClick={() => scrollToSection('booking')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-accent text-primary py-3 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-white transition-colors shadow-lg shadow-accent/20 flex items-center justify-center"
            >
              Book Now
            </motion.button>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-light text-secondary/60">
          <p>&copy; {new Date().getFullYear()} Amritha Surabhi Ayurvedha, Siddha Hospital. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
