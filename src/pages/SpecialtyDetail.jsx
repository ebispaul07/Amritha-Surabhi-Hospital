import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Stethoscope, Sparkles, Phone, ChevronRight, Star, Quote } from 'lucide-react';
import { specialties } from '../data/specialties';

// ── Animations ────────────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 18, delay: i * 0.08 },
  }),
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// ── Patient Reviews ───────────────────────────────────────────────────────────
const defaultReviews = [
  { name: "Rahul R.", review: "The doctors here are exceptional. I experienced significant relief after just a few sessions." },
  { name: "Priya S.", review: "Authentic Ayurvedic treatments in a very calming environment. Highly recommend this place." },
  { name: "Arjun V.", review: "Very professional and caring staff. The treatment was personalized and highly effective." },
  { name: "Lakshmi M.", review: "I have tried many places, but Amritha Surabhi stands out. Truly holistic healing." }
];

const specialtyReviewsMap = {
  'pain-management': [
    { name: "Rahul R.", review: "The doctors here are exceptional. My severe back pain reduced significantly after just one week of Kizhi and Abhyanga." },
    { name: "Lakshmi M.", review: "I had chronic knee pain for years. The personalized Ayurvedic treatment here brought me back to my feet without any side effects." },
    { name: "Suresh Nair", review: "Very professional and caring staff. The Marma chikitsa worked wonders for my frozen shoulder." },
    { name: "Anjali P.", review: "The best place for holistic healing. I no longer rely on painkillers thanks to their effective root-cause approach." },
    { name: "Vishnu Prasad", review: "My sciatica was unbearable, but the Basti treatment provided immense relief. Highly recommend this place." }
  ],
  'fertility-gynecology': [
    { name: "Priya S.", review: "Authentic Ayurvedic treatments in a very calming environment. They helped regulate my PCOS naturally." },
    { name: "Aishwarya K.", review: "I struggled with irregular cycles, but the herbal formulations and lifestyle guidance here truly changed my life." },
    { name: "Divya Menon", review: "The doctors listen patiently and offer highly effective, non-invasive treatments for hormonal imbalance." },
    { name: "Meenakshi K.", review: "Their holistic approach to fertility is incredible. We are deeply grateful to the doctors for their support." },
    { name: "Lakshmi M.", review: "Very authentic care. I experienced immense relief from dysmenorrhea within a few months of following their protocol." }
  ],
  'skin-hair-care': [
    { name: "Anjali P.", review: "The lepanam and internal purification treatments completely cleared my severe acne. I am so happy with the results!" },
    { name: "Rahul R.", review: "I suffered from chronic eczema, but their natural solutions provided lasting relief. My skin has never looked better." },
    { name: "Priya S.", review: "My hair fall reduced drastically after starting their prescribed herbal therapies and dietary corrections." },
    { name: "Divya Menon", review: "Their holistic dermatology approach is amazing. The pigmentation on my face has faded significantly." },
    { name: "Manu T.", review: "Very effective treatments for psoriasis. The doctors genuinely care about long-term healing." }
  ],
  'wound-management': [
    { name: "Karthik R.", review: "My father's diabetic ulcer was not healing for months, but their traditional Shodhana and Ropana protocols worked wonders." },
    { name: "Suresh Nair", review: "Excellent wound care! The medicated dressings accelerated the healing of my infected wound remarkably." },
    { name: "Arjun V.", review: "I am very grateful for their expertise. They successfully treated my varicose ulcer when other methods failed." },
    { name: "Vishnu Prasad", review: "Highly professional doctors and staff. The healing process was closely monitored and extremely effective." }
  ],
  'varicose-veins': [
    { name: "Lakshmi M.", review: "The Jalaukavacharana (leech therapy) drastically reduced the pain and swelling in my legs. Truly amazing results." },
    { name: "Manu T.", review: "Their holistic management of varicose veins has given me immense relief from the constant heaviness and discomfort." },
    { name: "Priya S.", review: "I highly recommend their treatment. The herbal medications and lifestyle advice improved my circulation significantly." },
    { name: "Karthik R.", review: "I noticed a visible reduction in the swollen veins and skin discoloration. The Ayurvedic approach here is excellent." }
  ],
  'neurological-stress': [
    { name: "Aishwarya K.", review: "The Shirodhara treatment was incredibly relaxing and helped me overcome my severe insomnia and anxiety." },
    { name: "Rahul R.", review: "My chronic migraines have significantly reduced in frequency and intensity. The Nasya therapy here is highly effective." },
    { name: "Divya Menon", review: "We brought my uncle for stroke rehabilitation. The Rasayana chikitsa and therapies improved his mobility tremendously." },
    { name: "Arjun V.", review: "A very calming and healing environment. The treatments helped me regain mental clarity and manage stress effectively." }
  ]
};

// ── Main Component ────────────────────────────────────────────────────────────
const SpecialtyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const specialty = specialties.find((s) => s.id === id);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!specialty) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-2xl font-heading text-gray-500">Specialty not found.</p>
        <Link to="/" className="text-primary font-semibold underline">← Back to Home</Link>
      </div>
    );
  }

  // Adjacent specialties for navigation
  const currentIdx = specialties.findIndex((s) => s.id === id);
  const prev = specialties[(currentIdx - 1 + specialties.length) % specialties.length];
  const next = specialties[(currentIdx + 1) % specialties.length];

  return (
    <div className="min-h-screen bg-white font-body">
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden">
        {/* Parallax BG */}
        <motion.div
          style={{ y: heroY }}
          className={`absolute inset-0 bg-gradient-to-br ${specialty.gradient}`}
        />
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-black/10 blur-3xl" />
          <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-white/8 blur-2xl" />
        </div>

        {/* Floating icon */}
        <motion.div
          style={{ opacity: heroOpacity }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
          className="absolute top-1/2 right-10 md:right-24 -translate-y-1/2 text-8xl md:text-9xl select-none hidden sm:block opacity-20"
        >
          {specialty.icon}
        </motion.div>

        {/* Back button */}
        <div className="absolute top-6 left-6 z-20">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2.5 rounded-full font-semibold text-sm border border-white/30 hover:bg-white/30 transition-all shadow-lg"
          >
            <ArrowLeft size={16} />
            Back
          </motion.button>
        </div>

        {/* Breadcrumb */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 text-white/70 text-xs font-medium z-50">
          <Link to="/" className="hover:text-white transition-colors cursor-pointer py-2">Home</Link>
          <ChevronRight size={12} />
          <span className="hover:text-white transition-colors cursor-pointer py-2" onClick={() => { navigate('/'); setTimeout(() => { document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }, 300); }}>Services</span>
          <ChevronRight size={12} />
          <span className="text-white cursor-pointer py-2 hover:text-white/90 transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{specialty.title}</span>
        </div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 pb-16 md:pb-20 pt-28 w-full"
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1.5 rounded-full border border-white/30 mb-4 uppercase tracking-widest">
              <Stethoscope size={12} />
              Our Specialties
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white leading-tight mb-4">
              {specialty.icon} {specialty.title}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-white/85 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            {specialty.tagline}
          </motion.p>
        </motion.div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-20">
            <path d="M0 80V40C240 0 480 80 720 40C960 0 1200 80 1440 40V80H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

        {/* Overview */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start mb-20"
        >
          <div>
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                <span className="h-px w-6 bg-accent inline-block" />
                Overview
                <span className="h-px w-6 bg-accent inline-block" />
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 leading-tight mb-6">
                About this{' '}
                <span className="text-primary">Specialty</span>
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} custom={1} className="text-gray-600 leading-relaxed text-lg">
              {specialty.fullDesc}
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-8">
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  setTimeout(() => {
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }, 400);
                }}
                className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-primary/25 hover:bg-primary/90 hover:scale-105 transition-all"
              >
                <Phone size={18} />
                Book a Consultation
              </a>
            </motion.div>
          </div>

          {/* Stats card */}
          <motion.div variants={fadeUp} custom={1} className="space-y-4">
            {/* Conditions treated */}
            <div className="bg-secondary rounded-3xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="text-primary" size={20} />
                </div>
                <h3 className="font-heading font-bold text-gray-900 text-lg">Conditions We Treat</h3>
              </div>
              <ul className="space-y-2.5">
                {specialty.conditions.map((cond, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    custom={i * 0.5}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: specialty.color }} />
                    {cond}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.section>

        {/* Treatment Protocols */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-20"
        >
          <motion.div variants={fadeUp} className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-3">
              <span className="h-px w-6 bg-accent inline-block" />
              Treatment Approach
              <span className="h-px w-6 bg-accent inline-block" />
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
              How We <span className="text-primary">Heal</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {specialty.treatments.map((treatment, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
                className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm overflow-hidden cursor-default"
              >
                {/* Accent bar */}
                <div className="absolute top-0 left-0 h-1 w-full rounded-t-2xl" style={{ backgroundColor: specialty.color }} />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${specialty.color}15` }}
                >
                  <Sparkles size={20} style={{ color: specialty.color }} />
                </div>
                <p className="font-semibold text-gray-800">{treatment}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* YouTube Video Section */}
        {specialty.youtubeId && (
          <motion.section
            initial="hidden"
            whileInView="show"
            variants={stagger}
            viewport={{ once: true, margin: '-80px' }}
            className="mb-20"
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-3">
                <span className="h-px w-6 bg-accent inline-block" />
                Featured Video
                <span className="h-px w-6 bg-accent inline-block" />
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
                Learn More About <span className="text-primary">{specialty.title}</span>
              </h2>
            </motion.div>
            
            <motion.div variants={fadeUp} className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-video relative mb-16">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${specialty.youtubeId}`}
                title={`${specialty.title} Video`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>

            {/* Patient Reviews Carousel */}
            <motion.div variants={fadeUp} className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-heading font-bold text-gray-900">Patient Experiences</h3>
                <p className="text-gray-500 mt-2 text-sm">Hear from those who have healed with us.</p>
              </div>
              
              {/* Horizontal Scroll Container */}
              <div className="flex overflow-x-auto gap-6 pb-8 px-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {(specialtyReviewsMap[specialty.id] || defaultReviews).map((review, idx) => (
                  <div 
                    key={idx} 
                    className="flex-none w-[300px] sm:w-[350px] bg-secondary rounded-2xl p-6 border border-gray-100 shadow-sm snap-center relative"
                  >
                    <Quote className="absolute top-4 right-4 text-primary/10 w-10 h-10" />
                    <div className="flex items-center gap-1 mb-4 text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-6 relative z-10 italic">
                      "{review.review}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary font-heading">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                        <p className="text-xs text-gray-500">Verified Patient</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.section>
        )}

        {/* CTA Strip */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80 }}
          className={`rounded-3xl bg-gradient-to-r ${specialty.gradient} p-10 md:p-14 text-center text-white mb-20 relative overflow-hidden`}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-black/10 blur-3xl" />
          </div>
          <div className="relative z-10">
            <div className="text-5xl mb-4">{specialty.icon}</div>
            <h2 className="text-3xl md:text-4xl font-heading font-black mb-3">Ready to Start Healing?</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto text-lg">
              Book a consultation with our specialists and take the first step toward holistic recovery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:09442707317"
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold text-base shadow-xl hover:bg-gray-50 transition-all"
              >
                <Phone size={18} />
                Call Now
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  navigate('/');
                  setTimeout(() => {
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }, 400);
                }}
                className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-base hover:bg-white/30 transition-all"
              >
                Book Appointment
              </motion.button>
            </div>
          </div>
        </motion.section>

        {/* Adjacent specialties nav */}
        <motion.section
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true }}
          className="border-t border-gray-100 pt-10"
        >
          <p className="text-center text-sm text-gray-400 uppercase tracking-widest font-semibold mb-6">Explore Other Specialties</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.div variants={fadeUp} className="flex-1">
              <Link
                to={`/specialty/${prev.id}`}
                className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 hover:border-primary/30 hover:bg-secondary transition-all group"
              >
                <ArrowLeft size={20} className="text-primary group-hover:-translate-x-1 transition-transform" />
                <div>
                  <p className="text-xs text-gray-400 mb-1">Previous</p>
                  <p className="font-heading font-bold text-gray-800 group-hover:text-primary transition-colors">{prev.title}</p>
                </div>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="flex-1">
              <Link
                to={`/specialty/${next.id}`}
                className="flex items-center justify-end gap-4 p-5 rounded-2xl border border-gray-100 hover:border-primary/30 hover:bg-secondary transition-all group text-right"
              >
                <div>
                  <p className="text-xs text-gray-400 mb-1">Next</p>
                  <p className="font-heading font-bold text-gray-800 group-hover:text-primary transition-colors">{next.title}</p>
                </div>
                <ChevronRight size={20} className="text-primary group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default SpecialtyDetail;
