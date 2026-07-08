import { useState } from 'react';
import { Eye, X, ZoomIn, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_DATA } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const filterOptions = [
    { id: 'all', label: 'All Projects' },
    { id: 'sofa', label: 'Sofa Cleaning' },
    { id: 'carpet', label: 'Carpet Extraction' },
    { id: 'office', label: 'Offices & Commercial' },
    { id: 'residential', label: 'Residential Homes' },
  ];

  const filteredItems = GALLERY_DATA.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'sofa') return item.category === 'sofa' || item.category === 'upholstery';
    return item.category === activeFilter;
  });

  const selectedItem = GALLERY_DATA.find((item) => item.id === selectedImageId);

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
            Our Work Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
            Prstine Spaces We Have Restored
          </h2>
          <p className="text-slate-600">
            Real, authentic action photos of our professional team deep-cleaning residential homes, modern corporate offices, and premium furniture in Nairobi.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeFilter === opt.id
                  ? 'bg-brand-green text-white shadow-md shadow-emerald-500/10'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedImageId(item.id)}
                className="group relative h-80 rounded-[2.5rem] overflow-hidden shadow-xs hover:shadow-xl cursor-zoom-in border border-slate-100 bg-slate-50"
              >
                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Glassy overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                {/* Eye Hover Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/95 text-brand-navy p-3.5 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="h-5 w-5 text-brand-green" />
                  </div>
                </div>

                {/* Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-lg leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-xs line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal View for detailed preview */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setSelectedImageId(null)}
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
                onClick={() => setSelectedImageId(null)}
                aria-label="Close Image Preview"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 150 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl max-w-4xl w-full border border-slate-100"
                onClick={(e) => e.stopPropagation()} // stop close on card click
              >
                <div className="grid md:grid-cols-12">
                  
                  {/* Left: Huge image */}
                  <div className="md:col-span-8 bg-slate-100 aspect-video md:aspect-auto md:h-[480px]">
                    <img
                      src={selectedItem.imageUrl}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Right: Description details */}
                  <div className="md:col-span-4 p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-green bg-emerald-50 px-2.5 py-1 rounded-sm">
                          {selectedItem.category}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-brand-navy text-2xl tracking-tight">
                        {selectedItem.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {selectedItem.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-6 border-t border-slate-100">
                      <div className="flex items-start space-x-2.5 text-xs text-slate-400 leading-normal bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Info className="h-4.5 w-4.5 text-brand-green shrink-0" />
                        <span>All operations are completed strictly using our state-of-the-art wet extraction machines.</span>
                      </div>
                      <a
                        href="#booking"
                        onClick={() => setSelectedImageId(null)}
                        className="w-full text-center block bg-brand-navy hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors shadow-xs"
                      >
                        Request Quote for this Task
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
