"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  ChevronRight,
  Check,
  ShoppingCart,
  FileText,
  Phone,
  Share2,
  Heart,
  Truck,
  Shield,
  Award,
  MessageCircle,
} from "lucide-react";

// Product database (in a real app, this would come from an API/CMS)
const productsDatabase: Record<string, {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  tagline: string;
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
  features: string[];
  images: string[];
  category: string;
  environment: string;
  warranty: string;
  delivery: string;
  relatedProducts: string[];
}> = {
  "hsc-dm": {
    id: "hsc-dm",
    name: "Computer Medical Cart (HSC-DM)",
    price: "₹79,000",
    tagline: "Mobile workstation for critical care environments",
    description: "Medical computer cart with lockable drawer, monitor mount, and large work surface.",
    longDescription: "The HSC-DM Computer Medical Cart is designed to meet the demanding requirements of modern healthcare facilities. Built with antimicrobial surfaces and silent mobility features, this cart brings critical data to the point of care. The height-adjustable mechanism ensures ergonomic comfort for healthcare professionals during long shifts, while the lockable storage drawers provide secure medication and equipment storage.",
    specs: [
      { label: "Height Range", value: "75-120cm (adjustable)" },
      { label: "Screen Compatibility", value: "15\" - 27\" monitors" },
      { label: "Weight Capacity", value: "25 kg" },
      { label: "Work Surface", value: "600 x 450mm" },
      { label: "Material", value: "Medical-grade aluminum" },
      { label: "Wheels", value: "4x 100mm silent casters" },
      { label: "Power", value: "Hot-swappable battery system" },
      { label: "Certifications", value: "CE, ISO 13485" },
    ],
    features: [
      "Height adjustable mechanism with gas spring",
      "Lockable storage drawers for medications",
      "Antimicrobial work surface coating",
      "Silent caster wheels for quiet operation",
      "Integrated cable management system",
      "Hot-swappable battery for 24/7 operation",
      "VESA mount compatible (75/100mm)",
      "Easy-clean surfaces for infection control",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a19b23c0-fc78-4471-904a-d3c72dcc1a31.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "3 Years",
    delivery: "5-7 business days",
    relatedProducts: ["hsc-03g", "mct09"],
  },
  "dm7": {
    id: "dm7",
    name: "Dual Motor Electric Standing Desk",
    price: "₹29,500",
    tagline: "Programmable sit-stand workstation for modern offices",
    description: "Premium dual motor electric standing desk with programmable memory and LED touch control.",
    longDescription: "Transform your workspace with the DM7 Dual Motor Electric Standing Desk. Featuring a powerful dual motor system for smooth, quiet height adjustment, this desk is designed for professionals who value both health and productivity. The LED touch control panel with 4 memory presets allows you to switch between your favorite positions instantly, while the anti-collision technology ensures safe operation even in busy environments.",
    specs: [
      { label: "Height Range", value: "60-125cm (electric)" },
      { label: "Desktop Size", value: "120 x 60cm" },
      { label: "Weight Capacity", value: "120 kg" },
      { label: "Motor Type", value: "Dual motor system" },
      { label: "Noise Level", value: "< 50dB" },
      { label: "Speed", value: "38mm/second" },
      { label: "Memory Presets", value: "4 programmable" },
      { label: "Frame Color", value: "Black / White / Grey" },
    ],
    features: [
      "Dual motor system for smooth lifting",
      "LED touch control panel",
      "4 programmable memory presets",
      "Anti-collision safety technology",
      "Timer reminder for sit/stand",
      "Cable management tray included",
      "Scratch-resistant desktop surface",
      "CE certified for safety",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a67af283-0498-4dd9-b344-b59fae6b3703.jpg",
    ],
    category: "Corporate",
    environment: "Corporate",
    warranty: "5 Years",
    delivery: "7-10 business days",
    relatedProducts: ["rt114", "3msg"],
  },
  "3msg": {
    id: "3msg",
    name: "Gas Spring Triple Monitor Mount",
    price: "₹10,500",
    tagline: "Create the ultimate multi-screen productivity setup",
    description: "Triple monitor desk mount with gas spring mechanism for effortless positioning.",
    longDescription: "Maximize your productivity with the 3MSG Gas Spring Triple Monitor Mount. Designed for professionals who demand multiple screens, this mount features independent gas spring arms that allow effortless positioning of each monitor. The sturdy C-clamp base provides rock-solid stability, while the 360° rotation capability lets you share your screen with colleagues easily. Compatible with VESA 75/100mm patterns, it supports monitors up to 27 inches.",
    specs: [
      { label: "Screen Size", value: "Up to 27\" each" },
      { label: "Weight Capacity", value: "9 kg per arm" },
      { label: "VESA Pattern", value: "75x75, 100x100mm" },
      { label: "Adjustment", value: "Gas spring mechanism" },
      { label: "Rotation", value: "360° at all joints" },
      { label: "Tilt Range", value: "+90° / -45°" },
      { label: "Material", value: "Die-cast aluminum" },
      { label: "Base Type", value: "C-clamp / Grommet" },
    ],
    features: [
      "Gas spring mechanism for effortless adjustment",
      "Independent arm positioning for each monitor",
      "360° rotation at all pivot points",
      "Built-in cable management clips",
      "Premium die-cast aluminum construction",
      "Quick-release VESA plate",
      "5-year warranty on mechanism",
      "Tool-free height adjustment",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/NEW_3MSG_V05_Mod.jpg",
    ],
    category: "Corporate",
    environment: "Corporate",
    warranty: "5 Years",
    delivery: "3-5 business days",
    relatedProducts: ["dm7", "lmsgp"],
  },
  "hsc-03g": {
    id: "hsc-03g",
    name: "Dual Monitor Medical Cart (HSC-03G)",
    price: "₹90,000",
    tagline: "Advanced dual monitor solution for ICU environments",
    description: "Dual monitor medical cart with foot pedal height adjustment for hands-free operation.",
    longDescription: "The HSC-03G Dual Monitor Medical Cart is engineered for ICU and critical care environments where hands-free operation is essential. The innovative foot pedal height adjustment allows healthcare professionals to adjust the workstation without interrupting patient care. Supporting dual monitors, this cart provides comprehensive visual access to patient data, imaging, and monitoring systems.",
    specs: [
      { label: "Height Range", value: "80-130cm (foot pedal)" },
      { label: "Screen Support", value: "Dual monitors up to 24\"" },
      { label: "Weight Capacity", value: "35 kg total" },
      { label: "Work Surface", value: "700 x 500mm" },
      { label: "Material", value: "Medical-grade steel & aluminum" },
      { label: "Wheels", value: "4x 125mm lockable casters" },
      { label: "Power", value: "Integrated power strip" },
      { label: "Certifications", value: "CE, ISO 13485, IEC 60601" },
    ],
    features: [
      "Foot pedal height adjustment for hands-free operation",
      "Dual monitor VESA mounts included",
      "4 lockable wheels for stability",
      "Integrated cable management system",
      "ICU-grade antimicrobial coating",
      "Large work surface with raised edges",
      "Keyboard tray with wrist rest",
      "Optional CPU holder available",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_fcb51147-6c1a-4696-aa9d-3129ae9807c6.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "3 Years",
    delivery: "5-7 business days",
    relatedProducts: ["hsc-dm", "mct09"],
  },
  "mct09": {
    id: "mct09",
    name: "Mobile Computer Cart (MCT09)",
    price: "₹25,500",
    tagline: "Compact mobile workstation for telemedicine and bedside care",
    description: "Lightweight mobile cart ideal for telemedicine and patient bedside consultations.",
    longDescription: "The MCT09 Mobile Computer Cart is designed for healthcare facilities that need flexible, space-efficient computing solutions. Its compact footprint makes it perfect for bedside consultations, telemedicine appointments, and mobile data entry. The lightweight yet sturdy construction allows easy movement between rooms while maintaining stability during use.",
    specs: [
      { label: "Height Range", value: "70-110cm (manual)" },
      { label: "Screen Compatibility", value: "Up to 22\" monitor" },
      { label: "Weight Capacity", value: "15 kg" },
      { label: "Work Surface", value: "450 x 350mm" },
      { label: "Cart Weight", value: "18 kg" },
      { label: "Wheels", value: "4x 75mm silent casters" },
      { label: "Power", value: "Optional battery pack" },
      { label: "Certifications", value: "CE certified" },
    ],
    features: [
      "Lightweight and maneuverable design",
      "Telemedicine-ready configuration",
      "Compact footprint for tight spaces",
      "Quick-lock wheel brakes",
      "Integrated handle for easy transport",
      "Optional laptop shelf available",
      "Cable management clips included",
      "Easy assembly in under 30 minutes",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "2 Years",
    delivery: "3-5 business days",
    relatedProducts: ["hsc-dm", "hsc-newlp"],
  },
  "hs-nb2": {
    id: "hs-nb2",
    name: "Endoscopic System Cart (HS-NB2)",
    price: "₹48,000",
    tagline: "Specialized cart for endoscopic and imaging equipment",
    description: "Multi-layer cart designed specifically for endoscopic systems with adjustable shelf heights.",
    longDescription: "The HS-NB2 Endoscopic System Cart is purpose-built for housing endoscopic equipment, monitors, and related imaging systems. With multiple adjustable shelves rated for heavy equipment, this cart provides a stable, organized platform for complex medical procedures. The thoughtful cable routing system keeps connections organized and reduces clutter in the procedure room.",
    specs: [
      { label: "Total Height", value: "1650mm" },
      { label: "Number of Layers", value: "4 adjustable shelves" },
      { label: "Weight per Layer", value: "20 kg maximum" },
      { label: "Shelf Size", value: "500 x 400mm" },
      { label: "Material", value: "Powder-coated steel" },
      { label: "Wheels", value: "4x 100mm antistatic casters" },
      { label: "Power", value: "6-outlet power strip" },
      { label: "Certifications", value: "CE, ISO 13485" },
    ],
    features: [
      "Adjustable layer heights for flexible configuration",
      "20kg capacity per shelf",
      "1650mm total height for equipment stacking",
      "Antistatic casters for sensitive equipment",
      "Integrated power strip with surge protection",
      "Rear cable management panel",
      "Lockable front casters",
      "Side rails for accessory mounting",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_aae61856-7717-4aad-a06f-0a19ba5b54ad.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "3 Years",
    delivery: "7-10 business days",
    relatedProducts: ["hsc-dm", "hsc-03g"],
  },
  "hsc-newlp": {
    id: "hsc-newlp",
    name: "Hospital Laptop Cart (HSC-NEWLP)",
    price: "₹56,500",
    tagline: "Enhanced mobility laptop cart for healthcare professionals",
    description: "Hospital-grade laptop cart with ergonomic design for extended use.",
    longDescription: "The HSC-NEWLP Hospital Laptop Cart combines mobility with ergonomic design for healthcare professionals who need computing access throughout their facility. The height-adjustable platform accommodates laptops up to 17 inches, while the sturdy construction handles the demands of daily hospital use. Features include lockable storage and easy-clean surfaces.",
    specs: [
      { label: "Height Range", value: "75-115cm (adjustable)" },
      { label: "Laptop Size", value: "Up to 17\" laptops" },
      { label: "Weight Capacity", value: "20 kg" },
      { label: "Platform Size", value: "500 x 400mm" },
      { label: "Cart Weight", value: "55 kg" },
      { label: "Wheels", value: "4x 100mm medical casters" },
      { label: "Power", value: "Optional UPS system" },
      { label: "Certifications", value: "CE, ISO 9001" },
    ],
    features: [
      "Mobile design optimized for hospitals",
      "55kg stable base prevents tipping",
      "Ergonomic height adjustment",
      "Lockable storage drawer",
      "Antimicrobial work surface",
      "Mouse pad with wrist support",
      "Integrated laptop security slot",
      "Easy-glide silent wheels",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Laptop_ver_001_V01.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "3 Years",
    delivery: "5-7 business days",
    relatedProducts: ["mct09", "hsc-dm"],
  },
  "hsc-dnew": {
    id: "hsc-dnew",
    name: "Computer Medical Cart (HSC-DNEW)",
    price: "₹59,000",
    tagline: "Cost-effective medical cart with essential features",
    description: "Value-oriented medical cart solution with all essential healthcare features.",
    longDescription: "The HSC-DNEW Computer Medical Cart delivers essential medical cart functionality at an accessible price point. Designed for healthcare facilities looking to expand their mobile computing infrastructure without compromising on quality, this cart includes all the core features needed for effective point-of-care computing. The reliable build quality ensures years of dependable service.",
    specs: [
      { label: "Height Range", value: "72-112cm (manual)" },
      { label: "Screen Compatibility", value: "15\" - 24\" monitors" },
      { label: "Weight Capacity", value: "22 kg" },
      { label: "Work Surface", value: "550 x 420mm" },
      { label: "Material", value: "Steel with powder coating" },
      { label: "Wheels", value: "4x 100mm casters (2 locking)" },
      { label: "Power", value: "Standard power strip" },
      { label: "Certifications", value: "CE certified" },
    ],
    features: [
      "Value pricing for budget-conscious facilities",
      "Full-featured medical cart design",
      "Reliable powder-coated steel construction",
      "Manual height adjustment",
      "VESA mount for monitors",
      "Basic cable management",
      "Storage basket included",
      "Easy-to-clean surfaces",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/products/Trolley_type_02_003.jpg",
    ],
    category: "Healthcare",
    environment: "Healthcare",
    warranty: "2 Years",
    delivery: "5-7 business days",
    relatedProducts: ["hsc-dm", "mct09"],
  },
  "bellabot": {
    id: "bellabot",
    name: "BellaBot Delivery Robot",
    price: "₹7,90,000",
    tagline: "AI-powered hospitality service robot",
    description: "Premium delivery robot for hotels and restaurants with autonomous navigation.",
    longDescription: "BellaBot revolutionizes hospitality service with its charming cat-like design and advanced AI capabilities. This autonomous delivery robot navigates complex environments using LiDAR and visual sensors, delivering food, amenities, and supplies to guests with precision and personality. Its interactive display and voice capabilities create memorable guest experiences while improving operational efficiency.",
    specs: [
      { label: "Navigation", value: "LiDAR + Visual SLAM" },
      { label: "Tray Capacity", value: "4 trays, 10kg each" },
      { label: "Battery Life", value: "12-24 hours continuous" },
      { label: "Charging Time", value: "4 hours to full" },
      { label: "Speed", value: "0.5-1.2 m/s adjustable" },
      { label: "Display", value: "10\" interactive touchscreen" },
      { label: "Dimensions", value: "549 x 530 x 1289mm" },
      { label: "Certifications", value: "CE, FCC, RoHS" },
    ],
    features: [
      "AI-powered autonomous navigation",
      "Multi-tray delivery system",
      "Voice interaction with guests",
      "24/7 operation capability",
      "Cute cat-like personality expressions",
      "Obstacle avoidance sensors",
      "Elevator integration supported",
      "Cloud-based fleet management",
    ],
    images: [
      "https://www.rifeindia.com/cdn/shop/files/Bella-1_300x_crop_center.jpg",
    ],
    category: "Hospitality",
    environment: "Hospitality",
    warranty: "1 Year",
    delivery: "14-21 business days",
    relatedProducts: [],
  },
};

// Default product for unknown slugs
const defaultProduct = {
  id: "default",
  name: "Product Not Found",
  price: "Contact for price",
  tagline: "This product may have been moved or is no longer available",
  description: "Please browse our catalog for similar products.",
  longDescription: "The product you're looking for is not in our database. Please contact us or browse our product categories to find what you need.",
  specs: [],
  features: [],
  images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"],
  category: "General",
  environment: "All",
  warranty: "Contact us",
  delivery: "Contact us",
  relatedProducts: [],
};

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = productsDatabase[slug] || defaultProduct;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-bg-light">
      <Header />

      {/* Breadcrumb */}
      <nav className="pt-28 pb-4 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              href={`/#${product.environment.toLowerCase()}`}
              className="hover:text-gold transition-colors"
            >
              {product.environment}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-text-main">{product.name}</span>
          </div>
        </div>
      </nav>

      {/* Product Hero */}
      <section className="pb-16 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-border-subtle mb-4">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                />
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Sale
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-gold"
                          : "border-border-subtle hover:border-gold/50"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        fill
                        className="object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-sm font-medium rounded-full">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-text-main mb-3">
                {product.name}
              </h1>

              <p className="text-lg text-text-muted mb-6">{product.tagline}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-3xl font-bold text-text-main">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-text-muted line-through">
                    {product.originalPrice}
                  </span>
                )}
                <span className="text-sm text-text-muted">+ GST</span>
              </div>

              {/* Key Features */}
              <div className="mb-8">
                <h3 className="font-semibold text-text-main mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.slice(0, 4).map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-text-muted"
                    >
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Actions */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center border border-border-subtle rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-text-muted hover:text-text-main transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 font-medium text-text-main min-w-[50px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-text-muted hover:text-text-main transition-colors"
                  >
                    +
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-gold-hover transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Inquiry
                </motion.button>

                <button className="p-3 border border-border-subtle rounded-lg text-text-muted hover:text-red-500 hover:border-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>

                <button className="p-3 border border-border-subtle rounded-lg text-text-muted hover:text-gold hover:border-gold transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <a
                  href="/contact"
                  className="flex items-center justify-center gap-2 border border-border-subtle rounded-lg py-3 text-text-main hover:border-gold hover:text-gold transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Quote</span>
                </a>
                <a
                  href="tel:+919899250704"
                  className="flex items-center justify-center gap-2 border border-border-subtle rounded-lg py-3 text-text-main hover:border-gold hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-bg-light-subtle rounded-xl">
                <div className="text-center">
                  <Truck className="w-6 h-6 text-gold mx-auto mb-1" />
                  <p className="text-xs text-text-muted">{product.delivery}</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-gold mx-auto mb-1" />
                  <p className="text-xs text-text-muted">{product.warranty} Warranty</p>
                </div>
                <div className="text-center">
                  <Award className="w-6 h-6 text-gold mx-auto mb-1" />
                  <p className="text-xs text-text-muted">ISO Certified</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-16 px-6 lg:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-main mb-8">
              Product Details
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Description */}
              <div>
                <h3 className="font-semibold text-text-main mb-4">Description</h3>
                <p className="text-text-muted leading-relaxed">
                  {product.longDescription}
                </p>

                <h3 className="font-semibold text-text-main mt-8 mb-4">
                  All Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-text-muted"
                    >
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="font-semibold text-text-main mb-4">
                  Specifications
                </h3>
                <div className="bg-bg-light rounded-xl overflow-hidden">
                  <table className="w-full">
                    <tbody>
                      {product.specs.map((spec, index) => (
                        <tr
                          key={index}
                          className={index % 2 === 0 ? "bg-white" : ""}
                        >
                          <td className="px-4 py-3 text-text-muted font-medium">
                            {spec.label}
                          </td>
                          <td className="px-4 py-3 text-text-main">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-12 dark-section">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-white mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Our experts are ready to help you find the perfect solution for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-gold text-[#0A0A0A] px-8 py-3 rounded-lg font-semibold hover:bg-gold-hover transition-colors"
            >
              <FileText className="w-5 h-5" />
              Request Quote
            </motion.a>
            <motion.a
              href="https://wa.me/919899250704"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </motion.a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
