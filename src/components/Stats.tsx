import { Users, Sparkles, Star, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats() {
  const stats = [
    {
      id: 'stat-1',
      value: '500+',
      label: 'Happy Clients',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: 'stat-2',
      value: '98%',
      label: 'Satisfaction Rate',
      icon: Sparkles,
      color: 'text-brand-green',
      bgColor: 'bg-emerald-50',
    },
    {
      id: 'stat-3',
      value: '10+',
      label: 'Professional Services',
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      id: 'stat-4',
      value: '5★',
      label: 'Average Rating',
      icon: Star,
      color: 'text-brand-yellow',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <section className="bg-white py-12 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center p-6 rounded-[2rem] bg-slate-50 border border-slate-100 text-center transition-all duration-300"
              >
                <div className={`p-3.5 rounded-xl ${stat.bgColor} ${stat.color} mb-4 shadow-xs`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <span className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight mb-1">
                  {stat.value}
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-medium tracking-wide">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
