import { useState } from 'react';
import { 
  Armchair, 
  Droplet, 
  Bed, 
  Building, 
  Home, 
  Sparkles, 
  Building2, 
  Check, 
  Plus, 
  Minus,
  Calculator, 
  ChevronRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { Service } from '../types';

// Map icon name string to Lucide icon components
const iconMap: Record<string, any> = {
  Armchair: Armchair,
  Droplet: Droplet,
  Bed: Bed,
  Building: Building,
  Home: Home,
  Sparkles: Sparkles,
  Building2: Building2,
};

interface ServicesProps {
  onSelectService: (serviceName: string, notes?: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'specialized' | 'residential' | 'commercial'>('all');
  
  // Calculator States
  const [calcService, setCalcService] = useState<string>('sofa');
  const [sofaSeats, setSofaSeats] = useState<number>(5);
  const [carpetSize, setCarpetSize] = useState<number>(20); // in square meters
  const [houseRooms, setHouseRooms] = useState<number>(3);
  const [isLeather, setIsLeather] = useState<boolean>(false);

  const filteredServices = SERVICES_DATA.filter(
    (s) => activeTab === 'all' || s.category === activeTab
  );

  // Calculate pricing
  const calculatePrice = () => {
    switch (calcService) {
      case 'sofa':
        const seatRate = isLeather ? 1200 : 1000;
        return {
          label: 'Sofa Cleaning',
          min: sofaSeats * seatRate,
          max: sofaSeats * (seatRate + 200),
          unit: `for ${sofaSeats} ${isLeather ? 'Leather' : 'Fabric'} seats`,
          details: `${sofaSeats} seats @ KSh ${seatRate}/seat. Sanitization and stain removal included.`
        };
      case 'carpet':
        return {
          label: 'Carpet Shampooing',
          min: carpetSize * 150,
          max: carpetSize * 250,
          unit: `for ${carpetSize} sq metres`,
          details: `KSh 150 - 250 per sq metre. Double-extraction steam cleaning included.`
        };
      case 'mattress':
        return {
          label: 'Mattress Extraction',
          min: 3000,
          max: 4500,
          unit: 'for standard double mattress',
          details: 'Includes dust mite sterilization, UV-C sanitizer exposure, and stain removal.'
        };
      case 'house':
        return {
          label: 'Regular House Cleaning',
          min: houseRooms * 2000,
          max: houseRooms * 2500 + 1000,
          unit: `for ${houseRooms} Bedrooms / Living rooms`,
          details: `Includes deep scrub of bathrooms, kitchens, balconies, and internal windows.`
        };
      default:
        return {
          label: 'Custom Commercial Service',
          min: 15000,
          max: 45000,
          unit: 'starting rate',
          details: 'Requires custom on-site assessment for accurate square foot breakdown.'
        };
    }
  };

  const currentEstimate = calculatePrice();

  const handleApplyEstimate = () => {
    const serviceNameMap: Record<string, string> = {
      sofa: 'Sofa Cleaning',
      carpet: 'Carpet Cleaning',
      mattress: 'Mattress Cleaning',
      house: 'House Cleaning'
    };
    const selectedName = serviceNameMap[calcService] || 'Custom Cleaning';
    const notes = `Estimated via Nairobi Shilling Calculator: KSh ${currentEstimate.min.toLocaleString()} - ${currentEstimate.max.toLocaleString()} ${currentEstimate.unit}`;
    onSelectService(selectedName, notes);
    
    // Scroll to booking section
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
            Exceptional Cleaning Solutions
          </h2>
          <p className="text-slate-600">
            Select a service category or estimate your project cost immediately using our interactive local pricing calculator.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'specialized', label: 'Specialized Upholstery & Carpets' },
            { id: 'residential', label: 'Residential Homes' },
            { id: 'commercial', label: 'Offices & Commercial' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Elegant Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const IconComp = iconMap[service.iconName] || Sparkles;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-white rounded-[2.5rem] border border-slate-100/80 shadow-xs hover:shadow-xl hover:border-brand-green/30 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  {/* Card Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={service.imageUrl}
                      alt={service.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 text-brand-green p-3 rounded-xl shadow-md backdrop-blur-xs">
                      <IconComp className="h-5 w-5" />
                    </div>
                    {service.priceEstimate && (
                      <div className="absolute bottom-4 right-4 bg-brand-navy/90 text-white px-3 py-1 rounded-lg text-xs font-mono font-semibold">
                        {service.priceEstimate}
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight">
                        {service.name}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {service.description}
                      </p>

                      {/* Benefits checklist */}
                      <ul className="space-y-2 pt-2 border-t border-slate-100">
                        {service.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2.5 text-xs text-slate-700 font-medium">
                            <Check className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => {
                          onSelectService(service.name);
                          const element = document.getElementById('booking');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="text-sm font-bold text-brand-navy hover:text-brand-green inline-flex items-center space-x-1.5 transition-colors group"
                      >
                        <span>Book Service</span>
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-slate-400 text-xs font-semibold capitalize font-mono bg-slate-100 px-2 py-1 rounded-sm">
                        {service.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Price Calculator (Mtongwe Road Estimator) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-brand-navy text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
        >
          <div className="grid lg:grid-cols-12 gap-8 p-8 sm:p-12 items-center">
            
            {/* Calculator Controls (Left) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full text-brand-green text-xs font-semibold uppercase tracking-wider">
                  <Calculator className="h-3.5 w-3.5" />
                  <span>Interactive Estimator</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
                  Nairobi Shilling Quote Calculator
                </h3>
                <p className="text-slate-300 text-sm">
                  Choose your cleaning task below and customize details to view a transparent market-friendly price estimation.
                </p>
              </div>

              {/* Service Select Row */}
              <div className="grid sm:grid-cols-4 gap-3">
                {[
                  { id: 'sofa', label: 'Sofa Clean' },
                  { id: 'carpet', label: 'Carpet Clean' },
                  { id: 'mattress', label: 'Mattress' },
                  { id: 'house', label: 'House Clean' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCalcService(item.id)}
                    className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      calcService === item.id
                        ? 'bg-brand-green text-white shadow-md'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Inputs depending on selected calcService */}
              <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-5">
                {calcService === 'sofa' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-slate-200">Sofa Capacity (Seats):</label>
                      <span className="font-mono font-bold text-brand-green text-lg">{sofaSeats} Seats</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setSofaSeats(Math.max(1, sofaSeats - 1))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={sofaSeats}
                        onChange={(e) => setSofaSeats(parseInt(e.target.value))}
                        className="flex-1 accent-brand-green h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <button
                        onClick={() => setSofaSeats(Math.min(20, sofaSeats + 1))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center space-x-3 pt-2">
                      <input
                        type="checkbox"
                        id="leather"
                        checked={isLeather}
                        onChange={(e) => setIsLeather(e.target.checked)}
                        className="h-4 w-4 text-brand-green focus:ring-brand-green border-slate-700 bg-slate-800 rounded-sm"
                      />
                      <label htmlFor="leather" className="text-sm text-slate-300 font-medium cursor-pointer">
                        This is a premium Leather Sofa (includes luxury conditioning)
                      </label>
                    </div>
                  </div>
                )}

                {calcService === 'carpet' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-slate-200">Carpet Size (Square Metres):</label>
                      <span className="font-mono font-bold text-brand-green text-lg">{carpetSize} m²</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setCarpetSize(Math.max(4, carpetSize - 5))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="range"
                        min="4"
                        max="200"
                        step="5"
                        value={carpetSize}
                        onChange={(e) => setCarpetSize(parseInt(e.target.value))}
                        className="flex-1 accent-brand-green h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <button
                        onClick={() => setCarpetSize(Math.min(200, carpetSize + 5))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 italic">
                      💡 Tip: Standard living room carpets are usually 6 m² to 15 m² (e.g. 3m x 4m is 12 m²).
                    </p>
                  </div>
                )}

                {calcService === 'mattress' && (
                  <div className="space-y-2">
                    <p className="text-sm text-slate-300 font-medium leading-relaxed">
                      Our mattress sanitization package is a flat standard rate covering dust mite eradication, dry-extraction vacuuming, steam sterilization, and organic scent therapy.
                    </p>
                    <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-start space-x-2">
                      <Info className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                      <span>Rate is KSh 3,000 for Single/Double beds, and KSh 4,500 for massive King/Queen size beds.</span>
                    </div>
                  </div>
                )}

                {calcService === 'house' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-slate-200">Number of Rooms (Bedrooms + Saloon):</label>
                      <span className="font-mono font-bold text-brand-green text-lg">{houseRooms} Rooms</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setHouseRooms(Math.max(1, houseRooms - 1))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={houseRooms}
                        onChange={(e) => setHouseRooms(parseInt(e.target.value))}
                        className="flex-1 accent-brand-green h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <button
                        onClick={() => setHouseRooms(Math.min(10, houseRooms + 1))}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-xl border border-slate-700 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 italic">
                      Includes meticulous scrubbing of kitchens and washrooms alongside specified living sectors.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Price Output Display (Right) */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6">
              <span className="text-slate-400 font-mono text-xs uppercase tracking-widest font-semibold block">
                Estimated Service Fee
              </span>
              
              <div className="space-y-2">
                <p className="font-display font-black text-3xl sm:text-4xl text-brand-green tracking-tight leading-none">
                  KSh {currentEstimate.min.toLocaleString()} - {currentEstimate.max.toLocaleString()}
                </p>
                <p className="text-slate-400 text-xs font-medium italic">
                  {currentEstimate.unit}
                </p>
              </div>

              <div className="text-slate-300 text-xs sm:text-sm bg-slate-800/40 p-4 rounded-xl border border-slate-800/70 leading-relaxed text-left">
                {currentEstimate.details}
              </div>

              <button
                onClick={handleApplyEstimate}
                className="w-full flex items-center justify-center space-x-2 bg-brand-green hover:bg-emerald-600 text-white py-3.5 px-6 rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20"
              >
                <span>Apply & Request Quote</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <p className="text-[10px] text-slate-500 leading-normal">
                *Estimates are based on standard cleanliness thresholds. Mtongwe Road team reserves accurate appraisal on initial field review.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
