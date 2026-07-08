import { Sparkles, Phone, Mail, MapPin, Facebook, Instagram, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Our Gallery', href: '#gallery' },
    { name: 'Customer Reviews', href: '#reviews' },
    { name: 'Get In Touch', href: '#contact' },
  ];

  const servicesLinks = [
    { name: 'Sofa Deep Extraction', href: '#services' },
    { name: 'Carpet Steam Shampoo', href: '#services' },
    { name: 'Mattress Sterilization', href: '#services' },
    { name: 'Modern Office Cleaning', href: '#services' },
    { name: 'Detailed House Cleaning', href: '#services' },
    { name: 'Move In / Out Packages', href: '#services' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="bg-brand-green text-white p-2.5 rounded-xl">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg sm:text-xl tracking-tight block leading-tight">
                  PERFECT
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-green block">
                  Cleaning Services
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-sm leading-relaxed font-normal">
              Perfect Cleaning Services is Nairobi's elite specialized upholstery extraction and steam cleaning service. Operating out of Mtongwe Road, we sanitise fabric, carpets, and corporate spaces to absolute perfection.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-brand-green text-slate-400 hover:text-white p-2.5 rounded-xl transition-all border border-slate-800"
                aria-label="Facebook Link"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-brand-green text-slate-400 hover:text-white p-2.5 rounded-xl transition-all border border-slate-800"
                aria-label="Instagram Link"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-brand-green text-slate-400 hover:text-white p-2.5 rounded-xl transition-all border border-slate-800"
                aria-label="WhatsApp Link"
              >
                <MessageSquare className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-brand-green text-slate-400 hover:text-white p-2.5 rounded-xl transition-all border border-slate-800 flex items-center justify-center font-bold text-xs"
                aria-label="TikTok Link"
              >
                {/* Custom TikTok text/logo representation */}
                <span className="font-mono scale-90">TikTok</span>
              </a>
            </div>
          </div>

          {/* Navigation Links Col */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider border-l-2 border-brand-green pl-2.5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-brand-green transition-colors duration-200 inline-flex items-center space-x-1 hover:translate-x-1 transform transition-transform"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider border-l-2 border-brand-green pl-2.5">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-brand-green transition-colors duration-200 inline-flex items-center space-x-1 hover:translate-x-1 transform transition-transform"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Address & Call details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider border-l-2 border-brand-green pl-2.5">
              Office Details
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>Mtongwe Road, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-5 w-5 text-brand-green shrink-0" />
                <a href="tel:+254700000000" className="hover:text-brand-green transition-colors font-semibold">
                  +254 700 000 000
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-5 w-5 text-brand-green shrink-0" />
                <a href="mailto:info@perfectcleaning.co.ke" className="hover:text-brand-green transition-colors">
                  info@perfectcleaning.co.ke
                </a>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-900/60 flex items-center space-x-2 text-xs text-brand-green font-semibold">
              <CheckCircle2 className="h-4.5 w-4.5 animate-pulse" />
              <span>Registered Cleaning Vendor</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {currentYear} Perfect Cleaning Services. All rights reserved. Located on Mtongwe Road, Nairobi.</p>
          
          <div className="flex items-center space-x-6">
            <a href="#about" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#about" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
            <span className="text-slate-600">|</span>
            <span>Crafted in Kenya</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
