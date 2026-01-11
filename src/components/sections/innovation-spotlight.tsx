"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Bot, Scan, MessageSquare } from "lucide-react";

interface InnovationProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  useCases: string[];
  image: string;
  icon: React.ReactNode;
}

const innovationProducts: InnovationProduct[] = [
  {
    id: "ai-avatar",
    name: "AI Avatar Kiosk",
    tagline: "24/7 concierge. Zero wait times. Infinite patience.",
    description:
      "Our AI-powered digital assistant handles inquiries, provides directions, and delivers personalized assistance around the clock.",
    useCases: ["Hotels", "Hospitals", "Corporate Lobbies", "Airports"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6Q7pKoUzZJnojXjEjEsAMkGmvnH-KtLbExtdHfA3yo-SmhZwjR7xBOFTMijF3juIFhB6gNR1Kwdhq3vv8Qt0xkoCJvuFc6EBcShp6kWHrtKGsBezG7ZBcYARM5U9OmWULJ18GDBTXOcxU0M4NE3oUuGa3dDX-gN1_XD1zvIRnT_Ys9mCJ41aVAuyy5MnXvtWNM7t8s0OkA_Aj4ONCTGfzEHt1FzQy3fTnXMDZs-B9u6B-ZRwqP2MUAJ0k5mR86vFV8vs_JsYYDg",
    icon: <MessageSquare className="size-6" />,
  },
  {
    id: "service-robot",
    name: "Service Robot",
    tagline: "Autonomous delivery. Silent. Reliable.",
    description:
      "Navigate complex environments with precision. From medication delivery in hospitals to room service in hotels.",
    useCases: ["Healthcare", "Hospitality", "Warehouses", "Retail"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6Q7pKoUzZJnojXjEjEsAMkGmvnH-KtLbExtdHfA3yo-SmhZwjR7xBOFTMijF3juIFhB6gNR1Kwdhq3vv8Qt0xkoCJvuFc6EBcShp6kWHrtKGsBezG7ZBcYARM5U9OmWULJ18GDBTXOcxU0M4NE3oUuGa3dDX-gN1_XD1zvIRnT_Ys9mCJ41aVAuyy5MnXvtWNM7t8s0OkA_Aj4ONCTGfzEHt1FzQy3fTnXMDZs-B9u6B-ZRwqP2MUAJ0k5mR86vFV8vs_JsYYDg",
    icon: <Bot className="size-6" />,
  },
  {
    id: "facial-recognition",
    name: "Smart Access Cabinet",
    tagline: "Secure access. No contact. No compromise.",
    description:
      "Advanced facial recognition technology for secure, contactless access to sensitive equipment and supplies.",
    useCases: ["Offices", "Healthcare", "Data Centers", "Schools"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx46gTnEDqxF6Ksk-kHYIBMkkP13m5ai0V8qy_irhz-1ApdviC5vn5P_4_CfMOuiJYMDXbjh48p4UvXWNUf226WCH9tLFCuYJSzVHWRdDT-mJfQFef9kxuq9883vimi0TNgz-JTwtvVvxno-LjgoCZJ75hEB0uaRSJ8-LlKnxCCqO7jNRYAJb_YE-S_qdqdiZQwZkts1l9kN69Ll39hpgPpHZKNEfdTK4TvfVwtWu7d55ey7zwFVy1P_7N6P7t7cfRMyE2XrKAiw",
    icon: <Scan className="size-6" />,
  },
];

export function InnovationSpotlight() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="innovation"
      ref={sectionRef}
      className="dark-section relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse 50% 50% at 50% 0%, rgba(201, 168, 108, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse 80% 50% at 100% 50%, rgba(201, 168, 108, 0.05) 0%, transparent 50%)
            `,
          }}
        />
        <div className="grain-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
            Innovation
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-white mb-6">
            Beyond Infrastructure.
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Introducing RIFE Intelligence — where precision engineering meets
            artificial intelligence.
          </p>
        </div>

        {/* Innovation Products */}
        <div className="space-y-32">
          {innovationProducts.map((product, index) => (
            <div
              key={product.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Product Image */}
              <div
                className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8">
                  {/* Glow effect */}
                  <div
                    className="absolute inset-0 opacity-50"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, rgba(201, 168, 108, 0.15) 0%, transparent 60%)`,
                    }}
                  />
                  <div className="relative w-full h-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                {/* Icon badge */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gold rounded-2xl flex items-center justify-center text-bg-dark shadow-lg shadow-gold/20">
                  {product.icon}
                </div>
              </div>

              {/* Product Details */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-white mb-4">
                  {product.name}
                </h3>
                <p className="text-xl text-gold mb-6">{product.tagline}</p>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Use Cases */}
                <div className="mb-8">
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-4">
                    Applications
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {product.useCases.map((useCase) => (
                      <span
                        key={useCase}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/80"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all group"
                >
                  Request Demo
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Innovation CTA */}
        <div
          className={`mt-32 text-center transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "800ms" }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gold text-bg-dark px-10 py-5 rounded-full font-semibold text-lg hover:bg-gold-hover transition-colors"
          >
            Schedule Innovation Demo
            <ArrowRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
