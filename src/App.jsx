import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Gallery from './components/Gallery';
import VideoGallery from './components/VideoGallery';
import LocationContact from './components/LocationContact';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-body text-text-color bg-white relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <VideoGallery />
        <BookingForm />
        <LocationContact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
