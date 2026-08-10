export interface Product {
  id: string;
  name: string;
  category: 'Modern Modular' | 'Classic Wood' | 'Handleless Minimal' | 'Smart Appliances' | 'Storage Systems';
  tagline: string;
  basePrice: number; // in USD or converted
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  finishes: { name: string; hex: string; previewImage?: string }[];
  layouts: ('L-Shape' | 'U-Shape' | 'Island' | 'Parallel' | 'Straight')[];
  materials: string[];
  warrantyYears: number;
  featured?: boolean;
  bestseller?: boolean;
  description: string;
  features: string[];
  dimensionsDefault: { lengthFeet: number; widthFeet: number };
}

export interface CartItem {
  id: string;
  product: Product;
  selectedFinish: string;
  selectedLayout: string;
  customLengthFeet: number;
  customWidthFeet: number;
  calculatedPrice: number;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  kitchenModel: string;
  rating: number;
  comment: string;
  avatar: string;
  kitchenImage: string;
  videoUrl?: string;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  image: string;
  bio: string;
  socials: { linkedin?: string; email?: string };
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  pricePerSqFt: number;
  estimatedTotal: string;
  popular?: boolean;
  features: string[];
  hardwareGrade: string;
  warranty: string;
  deliveryDays: number;
}

export interface ShowroomLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Design & Customization' | 'Pricing & Payment' | 'Installation & Delivery' | 'Warranty & Care';
}
