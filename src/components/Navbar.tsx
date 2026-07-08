import { useState } from 'react';
import { Sparkles, Phone, Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glassmorphism border-b border-slate-200/50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="bg-brand-green text-white p-2.5 rounded-xl shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-bold text-lg sm:text-xl text-brand-navy tracking-tight block leading-tight">
                PERFECT
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-green block">
                Cleaning Services
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-brand-navy font-bold text-xs uppercase tracking-wider transition-colors duration-200 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-green transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call & Quote Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:+254700000000"
              className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-brand-navy px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border border-slate-200"
            >
              <Phone className="h-4 w-4 text-brand-green" />
              <span>Call Now</span>
            </a>
            <a
              href="#booking"
              className="flex items-center space-x-2 bg-brand-green hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden space-x-3">
            {/* Quick mobile dial button */}
            <a
              href="tel:+254700000000"
              className="bg-brand-green/10 text-brand-green p-2.5 rounded-full hover:bg-brand-green/20 transition-colors"
              aria-label="Call Perfect Cleaning"
            >
              <Phone className="h-4 w-4" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl hover:bg-slate-100 text-brand-navy focus:outline-hidden transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-brand-green font-medium text-base transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <a
                  href="tel:+254700000000"
                  className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-brand-navy py-3 px-4 rounded-xl text-sm font-semibold transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-green" />
                  <span>Call Now</span>
                </a>
                <a
                  href="#booking"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-brand-green hover:bg-emerald-600 text-white py-3 px-4 rounded-xl text-sm font-semibold transition-colors shadow-xs"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Today</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
