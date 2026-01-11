"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Stethoscope,
  ShieldCheck,
  Clock,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Building,
  Users,
  Award,
  Phone,
} from "lucide-react";

const challenges = [
  {
    icon: Clock,
    title: "Time-Critical Care",
    description: "Healthcare professionals need instant access to patient data at the point of care, without delays.",
  },
  {
    icon: ShieldCheck,
    title: "Infection Control",
    description: "Equipment must meet strict hygiene standards with antimicrobial surfaces and easy-clean designs.",
  },
  {
    icon: Users,
    title: "Staff Ergonomics",
    description: "Long shifts demand equipment that reduces strain and supports proper posture for caregivers.",
  },
  {
    icon: TrendingUp,
    title: "Operational Efficiency",
    description: "Hospitals need mobile solutions that adapt to changing workflows and patient needs.",
  },
];

const products = [
  {
    id: "hsc-dm",
    name: "Computer Medical Cart (HSC-DM)",
    price: "₹79,000",
    description: "Mobile workstation for critical care with height-adjustable mechanism and lockable storage.",
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a19b23c0-fc78-4471-904a-d3c72dcc1a31.jpg",
    features: ["Height adjustable", "Lockable drawers", "Silent wheels"],
  },
  {
    id: "hsc-03g",
    name: "Dual Monitor Medical Cart (HSC-03G)",
    price: "₹90,000",
    description: "Advanced dual monitor cart with foot pedal height adjustment for hands-free operation.",
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_fcb51147-6c1a-4696-aa9d-3129ae9807c6.jpg",
    features: ["Foot pedal control", "Dual monitors", "ICU compatible"],
  },
  {
    id: "mct09",
    name: "Mobile Computer Cart (MCT09)",
    price: "₹25,500",
    description: "Compact mobile workstation ideal for telemedicine and patient bedside consultations.",
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
    features: ["Lightweight", "Telemedicine ready", "Compact footprint"],
  },
  {
    id: "hs-nb2",
    name: "Endoscopic System Cart (HS-NB2)",
    price: "₹48,000",
    description: "Specialized cart for endoscopic equipment with adjustable layer heights.",
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_aae61856-7717-4aad-a06f-0a19ba5b54ad.jpg",
    features: ["Adjustable layers", "20kg/layer capacity", "1650mm height"],
  },
  {
    id: "hsc-newlp",
    name: "Hospital Laptop Cart (HSC-NEWLP)",
    price: "₹56,500",
    description: "Enhanced mobility laptop cart designed specifically for healthcare environments.",
    image: "https://www.rifeindia.com/cdn/shop/products/Laptop_ver_001_V01.jpg",
    features: ["Mobile design", "55kg weight", "Ergonomic height"],
  },
  {
    id: "hsc-dnew",
    name: "Computer Medical Cart (HSC-DNEW)",
    price: "₹59,000",
    description: "Cost-effective medical cart solution with all essential features for healthcare.",
    image: "https://www.rifeindia.com/cdn/shop/products/Trolley_type_02_003.jpg",
    features: ["Value pricing", "Full featured", "Reliable build"],
  },
];

const stats = [
  { value: "500+", label: "Hospitals" },
  { value: "25+", label: "Years Experience" },
  { value: "10,000+", label: "Units Deployed" },
  { value: "24/7", label: "Support" },
];

const caseStudy = {
  hospital: "Leading Multi-Specialty Hospital Chain",
  challenge: "Needed to upgrade 200+ workstations across 15 locations while maintaining 24/7 operations.",
  solution: "Deployed HSC-DM medical carts with phased implementation, zero downtime.",
  results: [
    "40% reduction in nurse documentation time",
    "Zero infection incidents linked to equipment",
    "95% staff satisfaction rating",
    "ROI achieved within 18 months",
  ],
};

export default function HealthcareSolutionsPage() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[80vh] flex items-center dark-section overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80"
            alt="Modern hospital corridor"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/80 to-[#0A0A0A]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <Stethoscope className="w-5 h-5 text-gold" />
              <span className="text-sm text-gold font-medium tracking-widest uppercase">
                Healthcare Solutions
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-white mb-6">
              Precision Infrastructure
              <br />
              for Healthcare
            </h1>

            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              From ICU workstations to mobile telemedicine carts, we deliver
              equipment that meets the demanding standards of modern healthcare
              while improving patient outcomes.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 rounded-full font-semibold hover:bg-gold-hover transition-colors"
              >
                View Products
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Request Consultation
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/90 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-24 px-6 lg:px-12 light-section">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
              Understanding Your Needs
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
              Healthcare Challenges
              <br />
              We Solve
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-border-subtle hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-semibold text-text-main mb-2">
                    {challenge.title}
                  </h3>
                  <p className="text-text-muted text-sm">
                    {challenge.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-6 lg:px-12 bg-bg-light-subtle">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
              Our Solutions
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
              Healthcare Products
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Purpose-built medical equipment designed for the demanding
              requirements of hospitals, clinics, and healthcare facilities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden border border-border-subtle hover:shadow-xl transition-all group"
              >
                <div className="relative aspect-square bg-bg-light p-8">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-text-main mb-2">
                    {product.name}
                  </h3>
                  <p className="text-text-muted text-sm mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-bg-light rounded text-xs text-text-muted"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gold">
                      {product.price}
                    </span>
                    <Link
                      href={`/products/${product.id}`}
                      className="text-sm text-gold font-medium hover:underline"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-24 px-6 lg:px-12 light-section">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
                Case Study
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
                Transforming Healthcare
                <br />
                Infrastructure
              </h2>

              <div className="flex items-center gap-3 mb-6">
                <Building className="w-5 h-5 text-gold" />
                <span className="font-medium text-text-main">
                  {caseStudy.hospital}
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-semibold text-text-main mb-2">
                    The Challenge
                  </h4>
                  <p className="text-text-muted">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-text-main mb-2">
                    Our Solution
                  </h4>
                  <p className="text-text-muted">{caseStudy.solution}</p>
                </div>
              </div>

              <h4 className="font-semibold text-text-main mb-4">Results</h4>
              <ul className="space-y-3">
                {caseStudy.results.map((result, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted">{result}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80"
                  alt="Hospital healthcare technology"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-border-subtle">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-gold" />
                  <div>
                    <p className="font-semibold text-text-main">ISO 13485</p>
                    <p className="text-xs text-text-muted">Medical Devices</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 dark-section">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-[family-name:var(--font-display)] text-white mb-6">
              Ready to Upgrade Your
              <br />
              Healthcare Infrastructure?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
              Schedule a consultation with our healthcare solutions team. We&apos;ll
              assess your needs and provide a customized recommendation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 rounded-full font-semibold hover:bg-gold-hover transition-colors"
              >
                Schedule Consultation
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="tel:+919899250704"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call: +91-989-925-0704
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
