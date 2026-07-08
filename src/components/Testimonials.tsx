import { Star, ShieldCheck, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS_DATA } from '../data';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative quotes background */}
      <div className="absolute top-10 right-10 text-slate-200/50 -z-10 select-none hidden lg:block">
        <Quote className="h-64 w-64 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
            Client Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
            Loved by Homes & Businesses in Nairobi
          </h2>
          <p className="text-slate-600">
            Read real, unedited reviews from our clients. From sofa extraction to office sanitation, our prompt service leaves lasting smiles.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {REVIEWS_DATA.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 relative"
            >
              <div className="space-y-4">
                {/* Stars and Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className={`h-4.5 w-4.5 ${
                          sIdx < rev.rating
                            ? 'text-brand-yellow fill-brand-yellow'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {/* Verified badge */}
                  <span className="inline-flex items-center space-x-1 text-[10px] bg-emerald-50 text-brand-green px-2 py-0.5 rounded-full font-bold tracking-wide">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Commentary */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Details Footer */}
              <div className="flex items-center space-x-3.5 pt-6 mt-6 border-t border-slate-100">
                {/* Custom Avatar with initials */}
                <div className={`${rev.initialColor} text-white font-bold h-11 w-11 rounded-full flex items-center justify-center text-sm shadow-inner`}>
                  {rev.initials}
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-tight">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {rev.date} • Nairobi, Kenya
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Call to review badge */}
        <div className="mt-16 text-center space-y-2 bg-white/60 p-6 rounded-2xl border border-slate-100 max-w-xl mx-auto">
          <p className="text-sm text-slate-500 font-semibold">Are you an existing client?</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            We thrive on your honest feedback! Your words help us maintain absolute perfection along Mtongwe Road. Let us know how we did on our next visit.
          </p>
        </div>

      </div>
    </section>
  );
}
