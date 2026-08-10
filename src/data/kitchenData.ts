import { Product, Testimonial, TeamMember, PricingPlan, ShowroomLocation, FaqItem } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'The Nordik Zenith Modular Island Kitchen',
    category: 'Modern Modular',
    tagline: 'Sleek matte handleless finish with integrated Waterfall Quartz Island',
    basePrice: 4200,
    rating: 4.9,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'Matte Anthracite', hex: '#2B2D2F' },
      { name: 'Warm Nordic Oak', hex: '#8C6D53' },
      { name: 'Pure Cashmere White', hex: '#F2EFE9' },
      { name: 'Emerald Satin', hex: '#1E3D34' }
    ],
    layouts: ['Island', 'L-Shape', 'U-Shape'],
    materials: ['Boiling-Water Resistant Marine Plywood', 'Anti-Fingerprint Acrylic Lacquer', 'Calacatta Gold Quartz Countertop', 'Blum Soft-Close Hardware'],
    warrantyYears: 10,
    featured: true,
    bestseller: true,
    description: 'The Nordik Zenith represents the pinnacle of modern architectural kitchen design. Engineered with German handleless Gola profiles, anti-fingerprint nano-tech matte surfaces, and intelligent sensor LED task lighting.',
    features: [
      'German Soft-close tandem drawer systems (load capacity up to 60kg)',
      'Motorized touch-to-open upper wall lift units',
      'Waterproof & Termite-proof marine plywood structure',
      'Integrated hidden pantry tower with stainless steel pullout baskets',
      'Anti-bacterial hygienic Quartz stone surface'
    ],
    dimensionsDefault: { lengthFeet: 12, widthFeet: 10 }
  },
  {
    id: 'prod-2',
    name: 'Artisan Tuscan Matte Handleless Kitchen',
    category: 'Handleless Minimal',
    tagline: 'Warm terracotta tones paired with sleek brushed brass handle channels',
    basePrice: 3800,
    rating: 4.8,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'Tuscan Clay', hex: '#B85B35' },
      { name: 'Brushed Brass Accent', hex: '#D4AF37' },
      { name: 'Midnight Obsidian', hex: '#1C1C1C' }
    ],
    layouts: ['Parallel', 'L-Shape', 'Straight'],
    materials: ['Poly-Laminate Finish', 'Corian Solid Surface', 'Grass Dynapro Soft-Close Slides'],
    warrantyYears: 10,
    featured: true,
    description: 'A harmonious blend of earthy warmth and ultra-minimalist Italian design. Features seamless flush-mounted cabinetry and accent lighting strips.',
    features: [
      'Ergonomic Gola profile handles with soft LED illumination',
      'Built-in spice rack pull-outs and corner carousel systems',
      'Scratch and heat-resistant countertops',
      'Integrated appliance housing for oven and microwave'
    ],
    dimensionsDefault: { lengthFeet: 10, widthFeet: 8 }
  },
  {
    id: 'prod-3',
    name: 'Heritage Royal Walnut Classic Modular Kitchen',
    category: 'Classic Wood',
    tagline: 'Timeless solid wood craftsmanship with modern ergonomic interiors',
    basePrice: 5100,
    rating: 4.9,
    reviewsCount: 86,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'American Walnut', hex: '#4A2E1B' },
      { name: 'Classic Oak', hex: '#A3784A' },
      { name: 'Antique Ivory', hex: '#EDE8D0' }
    ],
    layouts: ['U-Shape', 'Island', 'L-Shape'],
    materials: ['Solid American Walnut / Oak Veneer', 'Natural Granite Slab', 'Traditional Brass Hardware'],
    warrantyYears: 12,
    featured: false,
    bestseller: true,
    description: 'Designed for lovers of vintage elegance who demand modern functional efficiency. Handcrafted shaker-style cabinet doors meet ultra-smooth German runners.',
    features: [
      'Solid wood shaker cabinet fronts with protective UV coating',
      'Deep drawer organizer systems for heavy cookware',
      'Overhead glass showcase cabinets with internal warm spotlights',
      'Custom butcher-block cutting board integration'
    ],
    dimensionsDefault: { lengthFeet: 14, widthFeet: 12 }
  },
  {
    id: 'prod-4',
    name: 'Urban Compact Parallel Modular Kitchen',
    category: 'Modern Modular',
    tagline: 'Maximum space utilization engineered for contemporary urban apartments',
    basePrice: 2900,
    rating: 4.7,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'High-Gloss Pure White', hex: '#FFFFFF' },
      { name: 'Slate Grey Gloss', hex: '#686D76' },
      { name: 'Teak Wood Grain', hex: '#735238' }
    ],
    layouts: ['Parallel', 'Straight'],
    materials: ['BWR Marine Grade Ply', 'High Gloss Poly-Gloss Finish', 'Kesseböhmer Smart Pullouts'],
    warrantyYears: 10,
    featured: true,
    description: 'Designed specifically for apartments and compact homes, offering dual parallel counters that maximize work triangle efficiency.',
    features: [
      'Optimized golden kitchen triangle workflow layout',
      'Vertical space optimization with full-height wall cabinets',
      'Integrated trash sorter & under-sink organizers',
      'Waterproof base cabinets with aluminum sink liners'
    ],
    dimensionsDefault: { lengthFeet: 9, widthFeet: 7 }
  },
  {
    id: 'prod-5',
    name: 'Smart Hydraulic Tall Pantry Tower Solution',
    category: 'Storage Systems',
    tagline: 'Heavy-duty 12-basket tall pantry system with touch motorized pull',
    basePrice: 1250,
    rating: 4.9,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'Chrome & Anthracite Glass', hex: '#333333' },
      { name: 'Brushed Champagne', hex: '#E6D7C3' }
    ],
    layouts: ['Island', 'L-Shape', 'U-Shape', 'Parallel', 'Straight'],
    materials: ['Toughened Glass Baskets', 'Heavy-Duty Electroplated Steel', 'Gas Spring Dampers'],
    warrantyYears: 10,
    description: 'Turn narrow vertical wall niches into high-capacity food pantries. Each basket glides out effortlessly upon opening.',
    features: [
      '12 adjustable tray heights',
      'Maximum load capacity of 120kg',
      'Soft-closing and soft-opening action',
      'Anti-slip tray mats included'
    ],
    dimensionsDefault: { lengthFeet: 2, widthFeet: 2 }
  },
  {
    id: 'prod-6',
    name: 'Sleek Induction Hob & Touch Chimney Appliance Set',
    category: 'Smart Appliances',
    tagline: 'Automated gesture-controlled chimney with 4-zone smart induction cooktop',
    basePrice: 1450,
    rating: 4.8,
    reviewsCount: 75,
    image: 'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1200&q=80'
    ],
    finishes: [
      { name: 'Black German Schott Ceran Glass', hex: '#0F0F0F' }
    ],
    layouts: ['Island', 'L-Shape', 'U-Shape', 'Parallel', 'Straight'],
    materials: ['Schott Ceran Ceramic Glass', 'BLDC Silent Motor', 'Filterless Chimney Technology'],
    warrantyYears: 5,
    description: 'Experience smokeless cooking with gesture control induction technology and auto-clean heat extraction.',
    features: [
      'Touch and motion gesture control chimney',
      'Filterless auto-clean technology with thermal heating element',
      '1400 m³/hr suction capacity for heavy frying & grilling',
      'Child safety lock and power boost induction zones'
    ],
    dimensionsDefault: { lengthFeet: 3, widthFeet: 2 }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dr. Ananya & Rohit Sharma',
    role: 'Homeowners',
    location: 'Bangalore / Silicon Valley Villa',
    kitchenModel: 'Nordik Zenith Island Kitchen',
    rating: 5,
    comment: 'SleekCraft transformed our kitchen into the highlight of our house! The 3D VR preview during consultation matched the exact final delivery within 42 days. German hinges are so quiet and smooth!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    kitchenImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    date: 'July 2026'
  },
  {
    id: 't-2',
    name: 'Vikramaditya Mehta',
    role: 'Architect & Interior Designer',
    location: 'Mumbai Penthouse Project',
    kitchenModel: 'Artisan Tuscan Matte Handleless',
    rating: 5,
    comment: 'As an architect, I am extremely demanding regarding tolerances and material grade. SleekCraft’s BWR plywood and Gola handles exceeded standards. Their 10-year warranty gives my clients absolute peace of mind.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    kitchenImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    date: 'June 2026'
  },
  {
    id: 't-3',
    name: 'Sophie & Marcus Vance',
    role: 'Culinary Enthusiasts',
    location: 'Singapore Riverfront Apartment',
    kitchenModel: 'Urban Compact Parallel Kitchen',
    rating: 5,
    comment: 'We have a compact space but love hosting dinner parties. The smart tall pantry tower and corner carousel created double the storage we previously had. Highly recommend SleekCraft!',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    kitchenImage: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=800&q=80',
    date: 'May 2026'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Marco Bellini',
    role: 'Chief Design Architect',
    experience: '18+ Years',
    specialization: 'Italian Ergonomics & Minimalist Kitchen Spaces',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    bio: 'Former lead designer at Milan Design Studio. Marco brings European functional aesthetics and space-optimization science to every modular layout.',
    socials: { linkedin: '#', email: 'marco@sleekcraft.com' }
  },
  {
    id: 'tm-2',
    name: 'Priya Nambiar',
    role: 'Head of Ergonomics & Space Science',
    experience: '14+ Years',
    specialization: 'Custom Storage & Work-Triangle Optimization',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Specializing in residential interior engineering, Priya ensures that every drawer, pantry height, and countertop depth is tailored for effortless daily motion.',
    socials: { linkedin: '#', email: 'priya@sleekcraft.com' }
  },
  {
    id: 'tm-3',
    name: 'Hans Weber',
    role: 'Master Craftsman & Hardware Engineer',
    experience: '22+ Years',
    specialization: 'German Soft-Close Systems & Precision Assembly',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    bio: 'Directing our state-of-the-art robotic manufacturing plant. Hans oversees zero-tolerance quality checks and 10-year durability testing.',
    socials: { linkedin: '#', email: 'hans@sleekcraft.com' }
  },
  {
    id: 'tm-4',
    name: 'Elena Rostova',
    role: 'Senior 3D VR Consultation Manager',
    experience: '10+ Years',
    specialization: 'Photorealistic VR Walkthroughs & Material Rendering',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    bio: 'Elena helps clients visualize their dream kitchens in real-time VR studio sessions before a single piece of wood is cut.',
    socials: { linkedin: '#', email: 'elena@sleekcraft.com' }
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-1',
    name: 'Essential Studio Package',
    tagline: 'Perfect for compact apartments and rental investment properties',
    pricePerSqFt: 35,
    estimatedTotal: '$2,800 – $4,200',
    hardwareGrade: 'Standard Soft-Close Steel Hinges',
    warranty: '5-Year Manufacturer Warranty',
    deliveryDays: 30,
    features: [
      'Moisture-Resistant HDMR Core Board',
      'High-Gloss Laminated Finishes (12 Colors)',
      'Basic Soft-Close Drawer Systems',
      'Granite Countertop Edge Profile',
      'Single Bowl Stainless Steel Sink Integration',
      'Free 2D CAD Layout & Onsite Measurement'
    ]
  },
  {
    id: 'plan-2',
    name: 'Premium Comfort Package',
    tagline: 'Our most popular choice for modern family homes',
    pricePerSqFt: 52,
    estimatedTotal: '$4,500 – $7,200',
    popular: true,
    hardwareGrade: 'German Blum Tandembox & Soft-Close',
    warranty: '10-Year Unconditional Warranty',
    deliveryDays: 45,
    features: [
      '100% BWR Waterproof Marine Plywood',
      'Anti-Scratch Acrylic & PU Lacquer Finishes',
      'Gola Profile Handleless Architectural System',
      'Calacatta Quartz Countertop Selection',
      'Includes Tall Pantry Unit & Corner Carousel',
      'Under-Cabinet Sensor LED Task Lighting',
      'Free 3D VR Photorealistic Design Consultation'
    ]
  },
  {
    id: 'plan-3',
    name: 'Luxury Heritage Signature',
    tagline: 'Bespoke solid wood, motorized lift cabinets, & chef-grade finishes',
    pricePerSqFt: 78,
    estimatedTotal: '$8,500 – $15,000+',
    hardwareGrade: 'Motorized Blum Servo-Drive & Grass Hardware',
    warranty: '15-Year Lifetime Warranty + Free Annual Maintenance',
    deliveryDays: 60,
    features: [
      'Solid American Walnut / Oak Shaker or Ceramic Fronts',
      'Waterfall Edge Exotic Quartz or Natural Sintered Stone',
      'Motorized Touch-to-Open Wall Cabinets',
      'Integrated Smart Appliances Housing (Oven, Microwave, Wine Chiller)',
      'Custom Cutlery Tray Inserts & Spice Rack Systems',
      'Dedicated Project Architect & VIP priority installation'
    ]
  }
];

export const SHOWROOMS: ShowroomLocation[] = [
  {
    id: 'sr-1',
    name: 'Downtown Flagship Experience Center',
    city: 'New York / Metro Central',
    address: '450 Fifth Avenue, Design District, Suite 120, NY 10018',
    phone: '+1 (212) 890-4420',
    hours: 'Mon - Sat: 9:30 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM',
    lat: 40.7517,
    lng: -73.9822,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-2',
    name: 'West Coast Innovation Hub',
    city: 'San Francisco / Bay Area',
    address: '88 Design Galleria Way, San Francisco, CA 94103',
    phone: '+1 (415) 620-3310',
    hours: 'Mon - Sat: 10:00 AM - 7:30 PM | Sun: Closed',
    lat: 37.7749,
    lng: -122.4194,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-3',
    name: 'European Design Center',
    city: 'London / Mayfair',
    address: '14 Berkeley Square, Mayfair, London W1J 6CB',
    phone: '+44 20 7946 0912',
    hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
    lat: 51.5098,
    lng: -0.1444,
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Design & Customization',
    question: 'How long does a 3D VR design consultation take and is it free?',
    answer: 'Our 3D VR Design Consultation is 100% free with no commitment. Our expert designers will measure your space (onsite or via video call), create a 3D model in 24-48 hours, and walk you through material options in our showroom or virtually.'
  },
  {
    id: 'faq-2',
    category: 'Design & Customization',
    question: 'Can I customize colors, finishes, and drawer hardware?',
    answer: 'Yes! Every SleekCraft kitchen is 100% modular and tailor-made. You can choose from over 50+ finishes (Acrylic, PU Lacquer, Glass, Wood Veneer), multiple handle profiles (Gola, J-Pull, Shaker, Touch-open), and German soft-close internal fittings.'
  },
  {
    id: 'faq-3',
    category: 'Installation & Delivery',
    question: 'What is the standard delivery timeline from order booking?',
    answer: 'Standard factory production and delivery takes between 30 to 45 days depending on the selected package. Onsite installation takes just 3 to 5 days because all cabinetry is precision pre-fabricated in our automated robotic plant.'
  },
  {
    id: 'faq-4',
    category: 'Warranty & Care',
    question: 'What materials are used to ensure water & termite resistance?',
    answer: 'We exclusively use Boiling-Water Resistant (BWR) Marine Grade Plywood bonded with phenolic resins for our base cabinets. It is tested under boiling water for 72 hours without delamination, guaranteeing 100% water and termite resistance.'
  },
  {
    id: 'faq-5',
    category: 'Pricing & Payment',
    question: 'Are there any hidden costs during installation?',
    answer: 'Zero hidden fees! Our itemized estimate includes full material costs, countertop fabrication, sink cutouts, hardware fittings, transportation, and professional installation charges.'
  },
  {
    id: 'faq-6',
    category: 'Warranty & Care',
    question: 'How does the 10-Year Warranty work?',
    answer: 'Our 10-Year Warranty covers cabinet structure, hinges, tandem drawer runners, and door lamination against swelling, rusting, or mechanism failure. We provide free replacement for any defective hardware component.'
  }
];

export const ACHIEVEMENTS = [
  { label: 'Happy Kitchens Installed', value: '50,000+', icon: 'Home' },
  { label: 'Customer Satisfaction Score', value: '98.6%', icon: 'Smile' },
  { label: 'Experience Showrooms Globally', value: '45+', icon: 'MapPin' },
  { label: 'International Design Awards', value: '18', icon: 'Award' }
];
