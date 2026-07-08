import { 
  Users, 
  Coins, 
  Cpu, 
  Leaf, 
  Calendar, 
  Zap, 
  ShieldCheck, 
  Check 
} from 'lucide-react';
import { motion } from 'motion/react';
import { FEATURES_DATA } from '../data';

// Map icon name strings to Lucide components
const iconMap: Record<string, any> = {
  Users: Users,
  Coins: Coins,
  Cpu: Cpu,
  Leaf: Leaf,
  Calendar: Calendar,
  Zap: Zap,
  ShieldCheck: ShieldCheck,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
              Our Core Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight leading-tight">
              Why Homeowners & Offices in Nairobi Choose Perfect Cleaning Services
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We do not just wipe surfaces; we restore living standards. Centered on Mtongwe Road, our premium equipment and professional team have earned a stellar reputation for trust and unmatched quality.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES_DATA.map((feat, idx) => {
            const IconComp = iconMap[feat.iconName] || ShieldCheck;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.06)' }}
                className="bg-slate-50 border border-slate-100 p-6 rounded-[2rem] flex flex-col justify-between hover:bg-white transition-all duration-300 relative group overflow-hidden"
              >
                {/* Decorative checkmark in top right corner */}
                <div className="absolute top-4 right-4 bg-emerald-500/10 text-brand-green p-1.5 rounded-full opacity-50 group-hover:opacity-100 transition-opacity">
                  <Check className="h-3.5 w-3.5 stroke-[3px]" />
                </div>

                <div className="space-y-4">
                  {/* Icon */}
                  <div className="bg-white p-3 rounded-xl inline-block shadow-xs text-brand-green border border-slate-100">
                    <IconComp className="h-6 w-6" />
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-lg leading-tight mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Bottom decorative accent bar */}
                <div className="w-0 h-1 bg-brand-green absolute bottom-0 left-0 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-tr from-brand-navy via-brand-navy/90 to-blue-900 text-white rounded-[2.5rem] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden border border-white/5"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display font-bold text-xl">Need a cleaning slot immediately?</h4>
            <p className="text-slate-300 text-sm">We accommodate emergency and same-day requests around Kilimani, Westlands, and Mtongwe Road.</p>
          </div>
          <a
            href="tel:+254700000000"
            className="bg-brand-green hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-md whitespace-nowrap text-sm shrink-0"
          >
            Call +254 700 000 000
          </a>
        </motion.div>

      </div>
    </section>
  );
}
