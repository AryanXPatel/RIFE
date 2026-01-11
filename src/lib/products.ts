// Product data types and real RIFE India product catalog

export interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
  category: "healthcare" | "corporate" | "education" | "hospitality" | "robotics";
  environment: string[];
  featured?: boolean;
}

// Healthcare Products - Real RIFE Products
export const healthcareProducts: Product[] = [
  {
    id: "hsc-dm",
    name: "Computer Medical Cart",
    price: "₹79,000",
    tagline: "Mobile workstation for critical care.",
    description:
      "Medical computer cart with lockable drawer, monitor mount, and large work surface. Designed for demanding healthcare environments with height-adjustable features.",
    specs: [
      "Height adjustable mechanism",
      "Lockable storage drawers",
      "Fits 15\"-27\" screens",
      "Silent caster wheels",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a19b23c0-fc78-4471-904a-d3c72dcc1a31.jpg",
    category: "healthcare",
    environment: ["Healthcare"],
    featured: true,
  },
  {
    id: "hsc-03g",
    name: "Dual Monitor Medical Cart",
    price: "₹90,000",
    tagline: "Sit or stand with foot pedal control.",
    description:
      "Advanced dual monitor medical cart with foot pedal height adjustment. Perfect for ICU environments where hands-free operation is essential.",
    specs: [
      "Foot pedal height adjustment",
      "4 lockable wheels",
      "Dual monitor support",
      "Cable management system",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_fcb51147-6c1a-4696-aa9d-3129ae9807c6.jpg",
    category: "healthcare",
    environment: ["Healthcare"],
  },
  {
    id: "mct09",
    name: "Mobile Computer Cart",
    price: "₹25,500",
    tagline: "Portable telemedicine solution.",
    description:
      "Mobile computer healthcare cart designed for hospital mobile workstations. Enables point-of-care computing with exceptional mobility.",
    specs: [
      "Lightweight design",
      "Telemedicine ready",
      "Quick-lock wheels",
      "Compact footprint",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
    category: "healthcare",
    environment: ["Healthcare"],
  },
];

// Corporate Products - Real RIFE Products
export const corporateProducts: Product[] = [
  {
    id: "dm7",
    name: "Dual Motor Electric Standing Desk",
    price: "₹29,500",
    tagline: "Programmable sit-stand workstation.",
    description:
      "Premium dual motor electric standing desk with programmable memory, timer function, and LED touch control. Anti-collision protection for safety.",
    specs: [
      "Dual motor system",
      "LED touch control",
      "4 memory presets",
      "Anti-collision protection",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a67af283-0498-4dd9-b344-b59fae6b3703.jpg",
    category: "corporate",
    environment: ["Corporate"],
    featured: true,
  },
  {
    id: "rt114",
    name: "CE Certified Electric Desk",
    price: "₹21,700",
    tagline: "Create your ideal workspace.",
    description:
      "CE certified single motor electric desk with premium oak table top. 3-year warranty backed quality for professional environments.",
    specs: [
      "120 x 60cm Oak Top",
      "Single motor lift",
      "3-year warranty",
      "CE certified",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-2_2d75c74d-38c6-4b47-b6b1-4079ce38b78a.jpg",
    category: "corporate",
    environment: ["Corporate"],
  },
  {
    id: "3msg",
    name: "Gas Spring Triple Monitor Mount",
    price: "₹10,500",
    tagline: "Triple screen productivity setup.",
    description:
      "Create an efficient work style with triple monitor setup. Gas spring mechanism for effortless positioning with 5-year warranty.",
    specs: [
      "Fits up to 27\" screens",
      "Gas spring adjustment",
      "5-year warranty",
      "VESA 75/100mm",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/NEW_3MSG_V05_Mod.jpg",
    category: "corporate",
    environment: ["Corporate"],
  },
  {
    id: "lmsgp",
    name: "Gas Spring Monitor Arm",
    price: "₹6,500",
    originalPrice: "₹8,500",
    tagline: "Die-cast aluminum precision.",
    description:
      "Premium die-casting aluminum monitor arm with integrated gas spring. Supports 20-32\" displays with clamp or grommet mounting options.",
    specs: [
      "Die-cast aluminum",
      "20-32\" display support",
      "360° rotation",
      "Clamp/grommet base",
    ],
    image: "https://www.rifeindia.com/cdn/shop/files/LMSGP-1.jpg",
    category: "corporate",
    environment: ["Corporate"],
  },
];

// Education Products
export const educationProducts: Product[] = [
  {
    id: "charge-hub-40",
    name: "40-Device Charging Cart",
    price: "₹89,999",
    tagline: "Secure charging for classrooms.",
    description:
      "Purpose-built charging cart for educational environments. Secure storage and smart charging distribution for tablets, laptops, and Chromebooks.",
    specs: [
      "40 device capacity",
      "Smart charging distribution",
      "Secure locking mechanism",
      "UV-C sanitization option",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
    category: "education",
    environment: ["Education"],
    featured: true,
  },
];

// Hospitality Products
export const hospitalityProducts: Product[] = [
  {
    id: "bellabot",
    name: "BellaBot Delivery Robot",
    price: "₹7,90,000",
    tagline: "AI-powered hospitality service.",
    description:
      "Premium delivery robot for hotels and restaurants. Autonomous navigation with AI-powered guest interaction for exceptional service experience.",
    specs: [
      "AI-powered navigation",
      "Multi-tray delivery",
      "Voice interaction",
      "24/7 operation",
    ],
    image: "https://www.rifeindia.com/cdn/shop/files/Bella-1_300x_crop_center.jpg",
    category: "hospitality",
    environment: ["Hospitality"],
    featured: true,
  },
  {
    id: "kettybot",
    name: "KettyBot Reception Robot",
    price: "₹6,90,000",
    tagline: "Delivery meets advertising.",
    description:
      "Delivery and reception robot with integrated advertising display. Perfect for restaurants, hotels, and retail environments.",
    specs: [
      "Ad display screen",
      "Autonomous delivery",
      "Guest greeting mode",
      "Restaurant integration",
    ],
    image: "https://www.rifeindia.com/cdn/shop/files/Ketty-1_300x_crop_center.jpg",
    category: "hospitality",
    environment: ["Hospitality"],
  },
];

// Innovation/AI Products
export const innovationProducts: Product[] = [
  {
    id: "temi",
    name: "Temi Telepresence Robot",
    price: "₹8,90,000",
    originalPrice: "₹12,50,000",
    tagline: "Bridge distances virtually.",
    description:
      "AI-powered telepresence robot for virtual interaction in workplaces and hospitals. Autonomous navigation with high-quality video conferencing.",
    specs: [
      "AI-powered navigation",
      "HD video conferencing",
      "Voice recognition",
      "Remote control app",
    ],
    image: "https://www.rifeindia.com/cdn/shop/files/TemiTelepresenceRobot-1_300x_crop_center.jpg",
    category: "robotics",
    environment: ["Healthcare", "Corporate"],
  },
];

// All products combined
export const allProducts: Product[] = [
  ...healthcareProducts,
  ...corporateProducts,
  ...educationProducts,
  ...hospitalityProducts,
  ...innovationProducts,
];

// Get product by ID
export function getProductById(id: string): Product | undefined {
  return allProducts.find((product) => product.id === id);
}

// Get products by category
export function getProductsByCategory(category: Product["category"]): Product[] {
  return allProducts.filter((product) => product.category === category);
}

// Get featured products
export function getFeaturedProducts(): Product[] {
  return allProducts.filter((product) => product.featured);
}

// Client logos for trust section
export const clientLogos = [
  { name: "Exxon Mobil", shortName: "EXXON" },
  { name: "IndiGo Airlines", shortName: "IndiGo" },
  { name: "Coca-Cola", shortName: "Coca-Cola" },
  { name: "HSBC", shortName: "HSBC" },
  { name: "PwC", shortName: "PwC" },
  { name: "SpiceJet", shortName: "SpiceJet" },
  { name: "British Airways", shortName: "BA" },
  { name: "Pepsi", shortName: "Pepsi" },
  { name: "Apollo Hospitals", shortName: "Apollo" },
  { name: "Fortis Healthcare", shortName: "Fortis" },
  { name: "Max Healthcare", shortName: "Max" },
  { name: "AIIMS", shortName: "AIIMS" },
];

// Stats for trust section
export const trustStats = [
  { value: "25+", label: "Years" },
  { value: "20,000+", label: "Products Sold" },
  { value: "500+", label: "Hospitals" },
  { value: "ISO", label: "9001:2015" },
];

// Company contact information
export const companyInfo = {
  phone: "+91-9899250704",
  alternatePhone: "+91-8851524150",
  email: "sales@rifeindia.com",
  supportEmail: "support@rifeindia.com",
  address: {
    line1: "#362, Vardhman Plaza-II",
    line2: "J Block Community Centre",
    line3: "Rajouri Garden, Delhi 110027",
    country: "India",
  },
  hours: "Mon-Sat, 9am-6pm IST",
  social: {
    linkedin: "https://linkedin.com/company/rife-india",
    youtube: "https://youtube.com/@rifeindia",
    whatsapp: "https://wa.me/919899250704",
  },
};
