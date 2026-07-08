import { CheckCircle2, MapPin, ShieldCheck, Clock, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      title: 'Trained & Uniformed Team',
      desc: 'Vetted, certified specialists wearing professional matching uniforms.',
      icon: Award,
    },
    {
      title: 'Always On Time',
      desc: 'Punctuality is our core belief. We respect your schedule.',
      icon: Clock,
    },
    {
      title: 'Eco-Friendly Methods',
      desc: 'Pet-safe and child-safe cleaning formulas from certified suppliers.',
      icon: ShieldCheck,
    },
    {
      title: 'Mtongwe Road Hub',
      desc: 'Centrally located to quickly serve homes and offices across Nairobi.',
      icon: MapPin,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Graphic representation / Grid of values */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6 order-2 lg:order-1">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-[2rem] bg-slate-50 hover:bg-slate-100/70 border border-slate-100 transition-colors duration-300 group"
                >
                  <div className="p-3 bg-white text-brand-green rounded-xl inline-block shadow-xs group-hover:scale-105 transition-transform">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-lg mt-4 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Storytelling Copy */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="space-y-2">
              <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
                Your Trusted Nairobi Cleaning Partners
              </h2>
            </div>

            <div className="text-slate-600 text-base sm:text-lg space-y-4 leading-relaxed font-normal">
              <p>
                <strong>Perfect Cleaning Services</strong> is a trusted Kenyan cleaning company located along Mtongwe Road, Nairobi. We specialize in creating healthier, cleaner, and fresher spaces for homes and businesses.
              </p>
              <p>
                Our team is rigorously trained, highly punctual, and fully committed to delivering exceptional customer satisfaction through advanced professional extraction equipment and eco-friendly cleaning methods.
              </p>
            </div>

            {/* Quick checkbullets list */}
            <ul className="space-y-3.5 pt-2">
              {[
                'Specialized sofa, carpet, and mattress deep extraction',
                'Pristine corporate office and commercial building upkeep',
                'Comprehensive move-in and post-construction cleaning',
                '100% satisfaction guarantee with free re-cleaning'
              ].map((bullet) => (
                <li key={bullet} className="flex items-start space-x-3 text-slate-700 font-medium text-sm sm:text-base">
                  <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href="#services"
                className="inline-flex items-center space-x-2 text-brand-navy hover:text-brand-green font-bold text-base transition-colors duration-200 group"
              >
                <span>Explore Our Cleaning Services</span>
                <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                  →
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
