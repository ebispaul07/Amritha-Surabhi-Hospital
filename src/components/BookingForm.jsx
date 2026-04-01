import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, User, Stethoscope } from 'lucide-react';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    treatment: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }
    if (!formData.date) newErrors.date = 'Preferred date is required';
    if (!formData.treatment) newErrors.treatment = 'Please select a treatment type';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', phone: '', date: '', treatment: '' });
      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden bg-secondary">
      {/* Background Decor */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80')`,
        }}
      ></div>

      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px] opacity-70"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[2px] w-12 bg-accent inline-block"></span>
              <span className="uppercase text-primary font-bold tracking-widest text-sm">Appointments</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-color mb-6 leading-tight">
              Ready to Start Your <br /> Healing Journey?
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg">
              Fill out the form to schedule a consultation with our experienced Ayurvedic & Siddha specialists. We ensure personal care and holistic remedies tailored just for you.
            </p>

            <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white/50 shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#25D366]/10 rounded-full blur-2xl"></div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4 relative z-10">Prefer WhatsApp?</h3>
              <p className="text-gray-600 mb-6 relative z-10">Connect with our support team instantly on WhatsApp for quick bookings and inquiries.</p>
              <a 
                href="https://wa.me/919442707317" 
                target="_blank" 
                rel="noreferrer"
                className="relative z-10 inline-flex items-center justify-center w-full sm:w-auto gap-2 bg-[#25D366] text-white px-8 py-3.5 rounded-full font-bold hover:bg-[#20bd5a] transition-all hover:-translate-y-1 shadow-lg shadow-[#25D366]/30"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.418-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.082 21.397c-1.449 0-2.819-.383-4.019-1.045l-4.524 1.189 1.218-4.411c-.742-1.258-1.164-2.715-1.164-4.276 0-4.904 3.98-8.884 8.883-8.884 4.903 0 8.884 3.98 8.884 8.884 0 4.906-3.981 8.884-8.884 8.884z"/></svg>
                Connect on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-gray-100/50">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-1 bg-accent rounded-full"></div>
              </div>
              <h3 className="text-3xl font-heading font-bold text-text-color mb-8 text-center">
                Book an Appointment
              </h3>

              {submitted && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-4 rounded-xl text-center font-medium shadow-sm animate-pulse">
                  Appointment requested successfully! Our team will contact you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border ${errors.name ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-primary focus:ring-primary/20'} rounded-xl focus:ring-4 transition-all outline-none font-medium`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-sm text-red-500 ml-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border ${errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-primary focus:ring-primary/20'} rounded-xl focus:ring-4 transition-all outline-none font-medium`}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-sm text-red-500 ml-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Preferred Date</label>
                  <div className="relative flex items-center">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border ${errors.date ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-primary focus:ring-primary/20'} rounded-xl focus:ring-4 transition-all outline-none font-medium cursor-pointer text-gray-600`}
                    />
                  </div>
                  {errors.date && <p className="mt-1 text-sm text-red-500 ml-1">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="treatment" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Treatment Type</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Stethoscope className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className={`block w-full pl-12 pr-10 py-3.5 bg-gray-50/50 border ${errors.treatment ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-primary focus:ring-primary/20'} rounded-xl focus:ring-4 transition-all outline-none appearance-none font-medium text-gray-700 cursor-pointer`}
                    >
                      <option value="" disabled hidden>Select Treatment</option>
                      <option value="general">General Consultation</option>
                      <option value="ayurveda">Ayurvedic Treatment</option>
                      <option value="siddha">Siddha Medicine</option>
                      <option value="pain">Pain Management</option>
                      <option value="detox">Detox & Rejuvenation</option>
                    </select>
                    {/* Custom Dropdown Arrow */}
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                       <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                  {errors.treatment && <p className="mt-1 text-sm text-red-500 ml-1">{errors.treatment}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/95 transition-all shadow-xl shadow-primary/30 transform hover:-translate-y-1 active:translate-y-0"
                  >
                    Confirm Appointment
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
