import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
import SpecialtyDetail from './pages/SpecialtyDetail';

// ── Home page layout ──────────────────────────────────────────────────────────
const HomePage = () => (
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

// ── Specialty detail layout ───────────────────────────────────────────────────
const SpecialtyPage = () => (
  <div className="font-body text-text-color bg-white relative">
    <SpecialtyDetail />
    <Footer />
    <FloatingActions />
  </div>
);

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/specialty/:id" element={<SpecialtyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
