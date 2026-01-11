"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Building2,
  Stethoscope,
  GraduationCap,
  Hotel,
  ChevronRight,
  ChevronLeft,
  Send,
  CheckCircle,
  Loader2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";

const industries = [
  { id: "healthcare", label: "Healthcare", icon: Stethoscope, description: "Hospitals, clinics, medical facilities" },
  { id: "corporate", label: "Corporate", icon: Building2, description: "Offices, enterprises, workspaces" },
  { id: "education", label: "Education", icon: GraduationCap, description: "Schools, universities, training centers" },
  { id: "hospitality", label: "Hospitality", icon: Hotel, description: "Hotels, restaurants, retail" },
];

const productInterests = {
  healthcare: [
    "Medical Carts",
    "Hospital Workstations",
    "ICU Equipment Mounts",
    "Telemedicine Solutions",
  ],
  corporate: [
    "Standing Desks",
    "Monitor Arms",
    "Ergonomic Accessories",
    "Meeting Room Solutions",
  ],
  education: [
    "Charging Carts",
    "Mobile Workstations",
    "Interactive Display Stands",
    "Computer Lab Equipment",
  ],
  hospitality: [
    "AI Service Robots",
    "Digital Signage Kiosks",
    "Self-Service Solutions",
    "Reception Automation",
  ],
};

const faqs = [
  {
    question: "What is the typical delivery time?",
    answer: "Standard delivery within India takes 5-10 business days. Express shipping options are available for urgent requirements.",
  },
  {
    question: "Do you offer installation services?",
    answer: "Yes, we provide professional installation services across major cities in India. Our team ensures proper setup and training.",
  },
  {
    question: "What warranty do you provide?",
    answer: "Most products come with a 3-5 year warranty covering manufacturing defects. Extended warranty options are available.",
  },
  {
    question: "Can I get a product demo?",
    answer: "Absolutely! We offer in-person demos at our Delhi showroom or virtual demonstrations via video call.",
  },
  {
    question: "Do you support bulk/institutional orders?",
    answer: "Yes, we specialize in B2B orders with special pricing for bulk purchases. Contact us for a custom quote.",
  },
];

export default function ContactPage() {
  const [step, setStep] = useState(1);
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    industry: "",
    products: [] as string[],
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleIndustrySelect = (industryId: string) => {
    setFormData((prev) => ({ ...prev, industry: industryId, products: [] }));
    setStep(2);
  };

  const handleProductToggle = (product: string) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter((p) => p !== product)
        : [...prev.products, product],
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setFormState("success");
  };

  const canProceedToStep3 = formData.products.length > 0;

  return (
    <div className="min-h-screen bg-bg-light">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-gold font-medium tracking-widest uppercase mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-display)] text-text-main mb-6"
          >
            Let&apos;s Transform
            <br />
            Your Space
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-muted max-w-xl mx-auto"
          >
            Tell us about your requirements and we&apos;ll create a custom solution
            tailored to your needs.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Multi-Step Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg border border-border-subtle overflow-hidden"
              >
                {/* Progress Bar */}
                <div className="px-8 pt-8">
                  <div className="flex items-center justify-between mb-8">
                    {[1, 2, 3].map((s) => (
                      <div key={s} className="flex items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                            step >= s
                              ? "bg-gold text-white"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {formState === "success" && s === 3 ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            s
                          )}
                        </div>
                        {s < 3 && (
                          <div
                            className={`w-24 md:w-32 h-1 mx-2 rounded transition-colors ${
                              step > s ? "bg-gold" : "bg-gray-100"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm mb-6">
                    <span className={step >= 1 ? "text-gold" : "text-gray-400"}>
                      Industry
                    </span>
                    <span className={step >= 2 ? "text-gold" : "text-gray-400"}>
                      Products
                    </span>
                    <span className={step >= 3 ? "text-gold" : "text-gray-400"}>
                      Details
                    </span>
                  </div>
                </div>

                {/* Form Steps */}
                <div className="px-8 pb-8">
                  <AnimatePresence mode="wait">
                    {/* Step 1: Industry Selection */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-semibold text-text-main mb-2">
                          What&apos;s your industry?
                        </h3>
                        <p className="text-text-muted mb-6">
                          Select the category that best describes your organization.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {industries.map((industry) => {
                            const Icon = industry.icon;
                            return (
                              <motion.button
                                key={industry.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleIndustrySelect(industry.id)}
                                className={`p-6 rounded-xl border-2 text-left transition-all ${
                                  formData.industry === industry.id
                                    ? "border-gold bg-gold/5"
                                    : "border-border-subtle hover:border-gold/50"
                                }`}
                              >
                                <Icon className="w-8 h-8 text-gold mb-3" />
                                <h4 className="font-semibold text-text-main mb-1">
                                  {industry.label}
                                </h4>
                                <p className="text-sm text-text-muted">
                                  {industry.description}
                                </p>
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Product Selection */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-semibold text-text-main mb-2">
                          What are you looking for?
                        </h3>
                        <p className="text-text-muted mb-6">
                          Select all products that interest you.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                          {productInterests[
                            formData.industry as keyof typeof productInterests
                          ]?.map((product) => (
                            <motion.button
                              key={product}
                              whileHover={{ scale: 1.01 }}
                              whileTap={{ scale: 0.99 }}
                              onClick={() => handleProductToggle(product)}
                              className={`p-4 rounded-lg border text-left transition-all ${
                                formData.products.includes(product)
                                  ? "border-gold bg-gold/10 text-gold"
                                  : "border-border-subtle hover:border-gold/50"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                                    formData.products.includes(product)
                                      ? "border-gold bg-gold"
                                      : "border-gray-300"
                                  }`}
                                >
                                  {formData.products.includes(product) && (
                                    <CheckCircle className="w-3 h-3 text-white" />
                                  )}
                                </div>
                                <span className="font-medium">{product}</span>
                              </div>
                            </motion.button>
                          ))}
                        </div>
                        <div className="flex justify-between">
                          <button
                            onClick={() => setStep(1)}
                            className="flex items-center gap-2 text-text-muted hover:text-text-main transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setStep(3)}
                            disabled={!canProceedToStep3}
                            className="flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Continue
                            <ChevronRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Contact Details */}
                    {step === 3 && formState !== "success" && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-semibold text-text-main mb-2">
                          Your Details
                        </h3>
                        <p className="text-text-muted mb-6">
                          We&apos;ll get back to you within 24 hours.
                        </p>
                        <form onSubmit={handleSubmit} className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label className="block text-sm font-medium text-text-main mb-2">
                                Name *
                              </label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-border-subtle rounded-lg focus:outline-none focus:border-gold transition-colors"
                                placeholder="Your full name"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-text-main mb-2">
                                Email *
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-border-subtle rounded-lg focus:outline-none focus:border-gold transition-colors"
                                placeholder="your@email.com"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label className="block text-sm font-medium text-text-main mb-2">
                                Phone *
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-border-subtle rounded-lg focus:outline-none focus:border-gold transition-colors"
                                placeholder="+91 98XXX XXXXX"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-text-main mb-2">
                                Company
                              </label>
                              <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-border-subtle rounded-lg focus:outline-none focus:border-gold transition-colors"
                                placeholder="Company name"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-text-main mb-2">
                              Additional Details
                            </label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              rows={4}
                              className="w-full px-4 py-3 border border-border-subtle rounded-lg focus:outline-none focus:border-gold transition-colors resize-none"
                              placeholder="Tell us more about your requirements, quantities, timeline..."
                            />
                          </div>
                          <div className="flex justify-between pt-4">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="flex items-center gap-2 text-text-muted hover:text-text-main transition-colors"
                            >
                              <ChevronLeft className="w-4 h-4" />
                              Back
                            </button>
                            <motion.button
                              type="submit"
                              disabled={formState === "submitting"}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50"
                            >
                              {formState === "submitting" ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                  Sending...
                                </>
                              ) : (
                                <>
                                  <Send className="w-5 h-5" />
                                  Submit Request
                                </>
                              )}
                            </motion.button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {/* Success State */}
                    {formState === "success" && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                          <CheckCircle className="w-10 h-10 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-semibold text-text-main mb-3">
                          Thank You!
                        </h3>
                        <p className="text-text-muted max-w-md mx-auto mb-6">
                          Your inquiry has been received. Our team will review your
                          requirements and get back to you within 24 hours.
                        </p>
                        <p className="text-sm text-gold">
                          Reference: #RIFE{Date.now().toString().slice(-6)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-lg border border-border-subtle p-6"
              >
                <h3 className="font-semibold text-text-main mb-6">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <a
                    href="tel:+919899250704"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                      <Phone className="w-5 h-5 text-gold group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-text-main">Phone</p>
                      <p className="text-text-muted">+91-989-925-0704</p>
                    </div>
                  </a>
                  <a
                    href="mailto:sales@rifeindia.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                      <Mail className="w-5 h-5 text-gold group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-text-main">Email</p>
                      <p className="text-text-muted">sales@rifeindia.com</p>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/919899250704"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                      <MessageCircle className="w-5 h-5 text-green-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-text-main">WhatsApp</p>
                      <p className="text-text-muted">Quick response</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-text-main">Office</p>
                      <p className="text-text-muted text-sm">
                        #362, Vardhman Plaza-II
                        <br />
                        Rajouri Garden, Delhi 110027
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-text-main">Hours</p>
                      <p className="text-text-muted">Mon-Sat, 9am-6pm IST</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* FAQ */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl shadow-lg border border-border-subtle p-6"
              >
                <h3 className="font-semibold text-text-main mb-6">
                  Frequently Asked
                </h3>
                <div className="space-y-3">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-border-subtle last:border-0 pb-3 last:pb-0">
                      <button
                        onClick={() =>
                          setExpandedFaq(expandedFaq === index ? null : index)
                        }
                        className="w-full text-left flex justify-between items-start gap-2"
                      >
                        <span className="font-medium text-text-main text-sm">
                          {faq.question}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 text-text-muted flex-shrink-0 transition-transform ${
                            expandedFaq === index ? "rotate-90" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {expandedFaq === index && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="text-sm text-text-muted mt-2 overflow-hidden"
                          >
                            {faq.answer}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
