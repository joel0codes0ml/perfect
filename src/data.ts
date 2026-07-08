import { Service, Review, Feature, GalleryItem } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'sofa-cleaning',
    name: 'Sofa Cleaning',
    description: 'Deep extraction shampooing and stain removal for fabric and leather sofas.',
    longDescription: 'Restore the beauty and hygiene of your living spaces. Using professional wet-extraction machinery, we deep-clean upholstery to remove ground-in dirt, sweat, beverage stains, and pet odours from the core of your sofa.',
    benefits: [
      'Fabric sofa deep cleaning',
      'Leather conditioning & leather sofa cleaning',
      'Tough stain removal (tea, wine, ink, ink-marks)',
      'Complete odour elimination & deodorization',
      'Sanitization to kill 99.9% of bacteria and allergens'
    ],
    imageUrl: '/src/assets/images/sofa_extraction_cleaning_1783489289691.jpg',
    iconName: 'Armchair',
    priceEstimate: 'KSh 1,000 per seat',
    category: 'specialized'
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    description: 'Steam cleaning and heavy-duty extraction for rugs and wall-to-wall carpets.',
    longDescription: 'High-traffic carpets collect dirt, dust, pollen, and bacteria. Our advanced industrial carpet scrubbing and wet-extraction shampooing lift deep-set grime, followed by professional drying extraction for rapid drying times.',
    benefits: [
      'Deep carpet shampooing & dirt loosening',
      'High-pressure steam cleaning',
      'Coffee, mud, and wine stain removal',
      'Fibre conditioning & softening',
      'Advanced water-extraction for faster drying'
    ],
    imageUrl: '/src/assets/images/carpet_cleaning_nairobi_1783489301427.jpg',
    iconName: 'Droplet',
    priceEstimate: 'KSh 150 - 250 per sq metre',
    category: 'specialized'
  },
  {
    id: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    description: 'Dust mite extraction and deep sanitization for a healthier, allergen-free sleep.',
    longDescription: 'We spend a third of our lives on our mattresses, yet they hold dust mites, dead skin cells, sweat, and allergens. Our deep extraction sanitization process ensures a pristine, allergy-friendly sleeping environment.',
    benefits: [
      'Industrial dust mite extraction',
      'Stain removal & fresh scent restoration',
      'UV-C sanitization & allergen neutralization',
      'Deep chemical-free steam extraction',
      'Greatly improves sleep hygiene and relieves allergy symptoms'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    iconName: 'Bed',
    priceEstimate: 'KSh 2,500 - 4,500 based on size',
    category: 'specialized'
  },
  {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    description: 'Meticulous cleaning for modern Nairobi corporate offices, lobbies, and workspaces.',
    longDescription: 'A clean workplace boosts morale and leaves a great impression on clients. We provide custom office cleaning solutions, handling workstation dusting, sanitation, windows, meeting rooms, washrooms, and high-touch areas.',
    benefits: [
      'Daily, weekly, or custom cleaning schedules',
      'Reception areas & boardroom polishing',
      'Workstation, computer, and screen sanitization',
      'Washroom deep cleaning & supply replenishment',
      'Trash removal & eco-friendly recycling segregation'
    ],
    imageUrl: '/src/assets/images/office_cleaning_nairobi_1783489313672.jpg',
    iconName: 'Building',
    priceEstimate: 'Contact for custom quote',
    category: 'commercial'
  },
  {
    id: 'house-cleaning',
    name: 'House Cleaning',
    description: 'Thorough and regular domestic cleaning for residential apartments and villas.',
    longDescription: 'Let our trained, reliable Kenyan cleaning professionals handle the chores. From scrubbing kitchen floors to dusting ceiling fans, we clean every corner of your home to perfection.',
    benefits: [
      'Deep kitchen cleaning (ovens, cupboards, sinks)',
      'Living room & bedroom dusting, sweeping, and mopping',
      'Bathroom disinfection & limescale removal',
      'Window frame, sill, and glass wiping',
      'Floor scrubbing, vacuuming, and wood floor polishing'
    ],
    imageUrl: '/src/assets/images/hero_cleaning_nairobi_1783489278026.jpg',
    iconName: 'Home',
    priceEstimate: 'KSh 4,000 - 10,000 based on size',
    category: 'residential'
  },
  {
    id: 'move-cleaning',
    name: 'Move-In / Move-Out Cleaning',
    description: 'Deep cleaning perfect for tenants securing deposits and landlords welcoming clients.',
    longDescription: 'Moving is stressful enough without having to worry about cleaning. Our specialized moving package delivers a pristine blank canvas. We deep-clean cupboards, scrub grout, clean tiles, and wash windows.',
    benefits: [
      'Secure security deposit refunds for tenants',
      'Turnkey presentation for real estate agents and landlords',
      'Scrubbing inside and outside of all kitchen cabinets',
      'Wall spot-cleaning & light switch sanitization',
      'Grout scrub & deep floor stripping'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    iconName: 'Sparkles',
    priceEstimate: 'KSh 6,000 - 15,000 based on size',
    category: 'residential'
  },
  {
    id: 'commercial-cleaning',
    name: 'Commercial Cleaning',
    description: 'Heavy-duty cleaning for shopping centres, high-rises, schools, and hospitals.',
    longDescription: 'Specialized industrial services for larger properties and high-occupancy commercial units. We utilize high-pressure washers, commercial buffers, and hospital-grade eco-disinfectants for high-traffic environments.',
    benefits: [
      'Apartment complex common area cleaning',
      'Shopping center & retail floor buffering',
      'Post-construction cleanup & debris removal',
      'School & medical clinic high-level sanitization',
      'Trained staff equipped with industrial safety gear (PPE)'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    iconName: 'Building2',
    priceEstimate: 'Custom quotation on-site',
    category: 'commercial'
  }
];

export const FEATURES_DATA: Feature[] = [
  {
    title: 'Professional Team',
    description: 'Our Kenyan technicians are thoroughly vetted, professionally trained, uniformed, and highly courteous.',
    iconName: 'Users'
  },
  {
    title: 'Affordable Prices',
    description: 'Get the most competitive rates in Nairobi without compromising on the quality and richness of our services.',
    iconName: 'Coins'
  },
  {
    title: 'Modern Equipment',
    description: 'We use industrial upholstery extraction machines, commercial steam cleaners, and heavy-duty dust vacuums.',
    iconName: 'Cpu'
  },
  {
    title: 'Eco-Friendly Products',
    description: 'We prioritize biodegradeable, child-safe, and pet-safe cleaning formulas that are gentle yet highly effective.',
    iconName: 'Leaf'
  },
  {
    title: 'Flexible Scheduling',
    description: 'Whether you need standard working hours, weekends, or emergency same-day slots, we fit right into your plan.',
    iconName: 'Calendar'
  },
  {
    title: 'Fast Response',
    description: 'Located at Mtongwe Road, we quickly reach Kilimani, Westlands, Langata, Karen, and surrounding Nairobi zones.',
    iconName: 'Zap'
  },
  {
    title: 'Satisfaction Guaranteed',
    description: 'If you are not 100% happy with our job, we will immediately return to re-clean any area free of charge.',
    iconName: 'ShieldCheck'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Asha K.',
    comment: 'They are the best. I have been using them since 2019 and have never been disappointed. I highly recommend them.',
    rating: 5,
    date: 'June 18, 2026',
    initials: 'AK',
    initialColor: 'bg-emerald-500'
  },
  {
    id: 'rev-2',
    name: 'Shikutwa Newton',
    comment: 'They are always on time. They do a commendable job and leave the house and seats very clean.',
    rating: 4,
    date: 'May 04, 2026',
    initials: 'SN',
    initialColor: 'bg-blue-600'
  },
  {
    id: 'rev-3',
    name: 'Benson Mutuku',
    comment: 'They arrive on time and leave your seats sparkling clean. I recommend their services.',
    rating: 4,
    date: 'April 22, 2026',
    initials: 'BM',
    initialColor: 'bg-amber-500'
  },
  {
    id: 'rev-4',
    name: 'Magdaline Maina',
    comment: 'The staff are very professional. Their services are top notch and very affordable.',
    rating: 5,
    date: 'March 15, 2026',
    initials: 'MM',
    initialColor: 'bg-teal-500'
  },
  {
    id: 'rev-5',
    name: 'Collin Kevogo',
    comment: 'Truly perfect as its name. Left our office space in Kilimani smelling incredibly fresh.',
    rating: 5,
    date: 'February 28, 2026',
    initials: 'CK',
    initialColor: 'bg-indigo-600'
  },
  {
    id: 'rev-6',
    name: 'Shaka Kevin',
    comment: 'Prompt and the best services. They made my sofas neat. I recommend them.',
    rating: 4,
    date: 'January 10, 2026',
    initials: 'SK',
    initialColor: 'bg-rose-500'
  },
  {
    id: 'rev-7',
    name: 'Steven Sherah',
    comment: 'Always available when required. Efficient services at all times.',
    rating: 4,
    date: 'December 12, 2025',
    initials: 'SS',
    initialColor: 'bg-cyan-600'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sofa Deep Extraction',
    description: 'Water extraction vacuum removes years of hidden dirt, dust, and stains from a living room sofa.',
    imageUrl: '/src/assets/images/sofa_extraction_cleaning_1783489289691.jpg',
    category: 'sofa'
  },
  {
    id: 'gal-2',
    title: 'Office Carpet Cleaning',
    description: 'Industrial rotary scrubber removing deep carpet shampoo residue in a corporate boardroom.',
    imageUrl: '/src/assets/images/carpet_cleaning_nairobi_1783489301427.jpg',
    category: 'carpet'
  },
  {
    id: 'gal-3',
    title: 'Premium Corporate Care',
    description: 'Detailed workstation sanitation and glass partition polishing in Nairobi Central.',
    imageUrl: '/src/assets/images/office_cleaning_nairobi_1783489313672.jpg',
    category: 'office'
  },
  {
    id: 'gal-4',
    title: 'Residential Deep Scrub',
    description: 'Comprehensive living area sanitization by our neat, trained residential team.',
    imageUrl: '/src/assets/images/hero_cleaning_nairobi_1783489278026.jpg',
    category: 'residential'
  },
  {
    id: 'gal-5',
    title: 'Upholstery Shampooing',
    description: 'Detailed steam-cleaning and extraction on a luxury fabric armchair.',
    imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800',
    category: 'upholstery'
  },
  {
    id: 'gal-6',
    title: 'Modern Nairobi Office Space',
    description: 'Lobby and reception area vacuuming with specialized high-filtration commercial machinery.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    category: 'office'
  }
];
