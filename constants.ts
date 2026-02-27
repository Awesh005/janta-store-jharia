
export interface Product {
  id: string;
  name: string;
  category: 'Tent Materials' | 'Wedding Decoration' | 'Furniture' | 'Lighting';
  image: string;
  specs: string[];
  description: string;
  badge?: 'Premium' | 'Best Seller' | 'New Arrival';
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Imperial Velvet Tent Fabric',
    category: 'Tent Materials',
    image: 'https://picsum.photos/seed/tent1/800/600',
    specs: ['100% Waterproof', 'Fire Retardant', 'UV Resistant'],
    description: 'High-density velvet fabric designed for luxury wedding tents. Provides a rich, matte finish with exceptional durability.',
    badge: 'Premium'
  },
  {
    id: '2',
    name: 'Crystal Chandelier Set',
    category: 'Lighting',
    image: 'https://picsum.photos/seed/light1/800/600',
    specs: ['K9 Crystal', 'Adjustable Height', 'LED Compatible'],
    description: 'Elegant crystal chandeliers that create a mesmerizing ambiance for grand wedding receptions.',
    badge: 'Best Seller'
  },
  {
    id: '3',
    name: 'Maharaja Banquet Chairs',
    category: 'Furniture',
    image: 'https://picsum.photos/seed/chair1/800/600',
    specs: ['Gold Plated Frame', 'High Resilience Foam', 'Stackable'],
    description: 'Royal-themed banquet chairs with intricate gold detailing and premium cushioning.',
    badge: 'New Arrival'
  },
  {
    id: '4',
    name: 'Floral Stage Backdrop',
    category: 'Wedding Decoration',
    image: 'https://picsum.photos/seed/deco1/800/600',
    specs: ['Modular Design', 'Artificial Silk Flowers', 'Easy Setup'],
    description: 'A stunning floral backdrop for wedding stages, customizable to match any color theme.',
  },
  {
    id: '5',
    name: 'Heavy Duty Truss System',
    category: 'Tent Materials',
    image: 'https://picsum.photos/seed/truss1/800/600',
    specs: ['Aluminum Alloy', 'High Load Capacity', 'Weatherproof'],
    description: 'Professional grade trussing for large scale event setups and lighting rigs.',
  },
  {
    id: '6',
    name: 'LED Par Lights (RGBW)',
    category: 'Lighting',
    image: 'https://picsum.photos/seed/led1/800/600',
    specs: ['DMX Control', '18x12W LEDs', 'Aluminum Housing'],
    description: 'Versatile stage lighting with smooth color mixing and high brightness.',
  }
];

export const BUSINESS_INFO = {
  name: 'Janta Stores',
  tagline: '30+ Years of Wholesale Trust in Wedding & Event Supplies',
  since: 1995,
  phone: '+91 98765 43210',
  email: 'sales@jantastores.com',
  address: 'Main Market, Dhanbad, Jharkhand - 826001',
  whatsappMessage: 'Hello Janta Stores, I am interested in bulk pricing. Please share details.',
  workingHours: 'Mon - Sat: 10:00 AM - 8:00 PM',
  stats: [
    { label: 'Years of Excellence', value: '30+' },
    { label: 'Retailers Served', value: '5000+' },
    { label: 'Premium SKUs', value: '1000+' },
    { label: 'States Covered', value: '15+' }
  ],
  faqs: [
    {
      question: 'Do you offer pan-India shipping?',
      answer: 'Yes, we provide reliable shipping services across India through our trusted logistics partners.'
    },
    {
      question: 'What is the minimum order quantity for wholesale?',
      answer: 'Minimum order quantities vary by product category. Generally, we cater to bulk orders for event planners and retailers.'
    },
    {
      question: 'Can I get customized tent materials?',
      answer: 'Absolutely! We specialize in custom fabrications for tents and decor based on your specific requirements.'
    }
  ],
  testimonials: [
    {
      name: 'Rajesh Kumar',
      role: 'Event Planner',
      content: 'Janta Stores has been our go-to supplier for a decade. Their quality is unmatched in the wholesale market.'
    },
    {
      name: 'Priya Sharma',
      role: 'Decor Business Owner',
      content: 'The variety of wedding furniture and lighting they offer is incredible. Highly recommended for bulk purchases.'
    }
  ]
};

export const GALLERY_ITEMS = [
  { id: '1', title: 'Royal Mehendi Setup', category: 'Mehendi', src: 'https://picsum.photos/seed/mehendi/1200/800' },
  { id: '2', title: 'Grand Haldi Decor', category: 'Haldi', src: 'https://picsum.photos/seed/haldi/1200/800' },
  { id: '3', title: 'Outdoor Wedding Canopy', category: 'Outdoor', src: 'https://picsum.photos/seed/outdoor/1200/800' },
  { id: '4', title: 'Elegant Evening Reception', category: 'Evening', src: 'https://picsum.photos/seed/evening/1200/800' },
  { id: '5', title: 'Traditional Mandap', category: 'Outdoor', src: 'https://picsum.photos/seed/mandap/1200/800' },
  { id: '6', title: 'Luxury Banquet Hall', category: 'Evening', src: 'https://picsum.photos/seed/banquet/1200/800' }
];
