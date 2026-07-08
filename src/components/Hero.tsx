import { Phone, Calendar, Star, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-50 pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            
            {/* Top Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full text-brand-green text-xs font-semibold uppercase tracking-wider"
            >
              <Star className="h-3.5 w-3.5 fill-brand-green" />
              <span>Nairobi's Best Cleaning Service</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-brand-navy tracking-tight leading-tight"
            >
              Professional Cleaning <br/><span className="text-brand-green underline decoration-brand-yellow underline-offset-8">You Can Trust</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Serving homes and businesses across Nairobi with reliable, affordable, and professional cleaning services. Located on Mtongwe Road.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#booking"
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-brand-green hover:bg-emerald-600 text-white px-8 py-4 rounded-xl text-base font-bold transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:scale-[1.02]"
              >
                <Calendar className="h-5 w-5" />
                <span>Book Cleaning Today</span>
              </a>
              <a
                href="tel:+254700000000"
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-brand-navy hover:bg-slate-900 text-white px-8 py-4 rounded-xl text-base font-bold transition-all duration-300 shadow-md hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5 text-brand-green animate-bounce" />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 max-w-lg mx-auto lg:mx-0"
            >
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 font-medium">
                <ShieldCheck className="h-5 w-5 text-brand-green shrink-0" />
                <span>Vetted Staff</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 font-medium">
                <Star className="h-5 w-5 text-brand-yellow fill-brand-yellow shrink-0" />
                <span>4.9★ Rated</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 font-medium">
                <MapPin className="h-5 w-5 text-brand-green shrink-0" />
                <span>Mtongwe Rd</span>
              </div>
            </motion.div>

          </div>

          {/* Right Side Visuals */}
          <div className="lg:col-span-6 relative">
            
            {/* Main Image Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-video lg:aspect-square max-w-xl mx-auto"
            >
              <img
                src="/src/assets/images/hero_cleaning_nairobi_1783489278026.jpg"
                alt="Perfect Cleaning Services Kenya professional team hard at work cleaning modern sofa and living room carpet"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </motion.div>

            {/* Decorative Floating Badges */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-2 sm:right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3 max-w-xs"
            >
              <div className="bg-emerald-100 text-brand-green p-2.5 rounded-xl">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Eco-friendly & Safe</p>
                <p className="text-sm font-bold text-brand-navy">100% Sanitized spaces</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="hidden sm:flex absolute top-10 -left-6 z-20 bg-brand-navy text-white p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-xs"
            >
              <div className="bg-brand-green text-white p-2.5 rounded-xl">
                <Star className="h-5 w-5 fill-white" />
              </div>
              <div>
                <p className="text-xs text-slate-300">Satisfied Customers</p>
                <p className="text-sm font-bold">500+ Reviews in Nairobi</p>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
