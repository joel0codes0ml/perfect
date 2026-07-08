/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Component Imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import BeforeAfter from './components/BeforeAfter';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import BookingsDashboard from './components/BookingsDashboard';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [bookingTrigger, setBookingTrigger] = useState<number>(0);

  // Triggered when user selects a service to book
  const handleSelectService = (serviceName: string, notes: string = '') => {
    setPrefilledService(serviceName);
    setPrefilledMessage(notes);
  };

  // Triggered when a booking is submitted
  const handleBookingSubmitted = () => {
    setBookingTrigger((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-x-hidden antialiased selection:bg-brand-green selection:text-white">
      
      {/* 1. Header Navigation */}
      <Navbar />

      <main>
        {/* 2. Hero Section with visual callout */}
        <Hero />

        {/* 3. Operational Counters & Stats */}
        <Stats />

        {/* 4. Mtongwe Road business details */}
        <About />

        {/* 5. Services with interactive Price Calculator */}
        <Services onSelectService={handleSelectService} />

        {/* 6. Why Choose Us Checkpoints */}
        <WhyChooseUs />

        {/* 7. Interactive Before-and-After Slider */}
        <BeforeAfter />

        {/* 8. Fully Filterable Bento Gallery */}
        <Gallery />

        {/* 9. Verified Customer Reviews Grid */}
        <Testimonials />

        {/* 10. Multi-field Booking Form */}
        <BookingForm 
          prefilledService={prefilledService} 
          prefilledMessage={prefilledMessage}
          onBookingSubmitted={handleBookingSubmitted}
        />

        {/* 11. Real-time simulated bookings tracker */}
        <BookingsDashboard refreshTrigger={bookingTrigger} />

        {/* 12. Location details & Google Maps Frame */}
        <Contact />
      </main>

      {/* 13. Brand Footer */}
      <Footer />

      {/* 14. Floating Action Triggers (Mobile conversion priority) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 sm:space-y-4">
        
        {/* Scroll back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white/90 hover:bg-white text-brand-navy p-3 rounded-full shadow-lg border border-slate-200/80 hover:scale-110 transition-all cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>

        {/* Quick dial */}
        <a
          href="tel:+254700000000"
          className="bg-brand-navy hover:bg-slate-900 text-white p-4 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center justify-center"
          title="Call Perfect Cleaning"
        >
          <Phone className="h-5 w-5 text-brand-green" />
        </a>

        {/* WhatsApp Floating button */}
        <a
          href="https://wa.me/254700000000?text=Hi%20Perfect%20Cleaning,%20I'd%20like%20to%20request%20a%20free%20quote."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center justify-center"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="h-5.5 w-5.5" />
        </a>

      </div>

    </div>
  );
}
