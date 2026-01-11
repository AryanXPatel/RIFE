"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
}

interface ProductShowcaseProps {
  id: string;
  environment: string;
  headline: string;
  description: string;
  heroImage: string;
  products: Product[];
  reversed?: boolean;
}

export function ProductShowcase({
  id,
  environment,
  headline,
  description,
  heroImage,
  products,
  reversed = false,
}: ProductShowcaseProps) {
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
      id={id}
      ref={sectionRef}
      className={`py-24 md:py-32 ${reversed ? "bg-bg-light-subtle" : "bg-bg-light"}`}
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Environment Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Hero Image */}
          <div
            className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${
              reversed ? "lg:order-2" : ""
            }`}
          >
            <Image
              src={heroImage}
              alt={environment}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-xs text-white/60 tracking-widest uppercase mb-2">
                {environment}
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`flex flex-col justify-center ${
              reversed ? "lg:order-1" : ""
            }`}
          >
            <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
              {environment} Solutions
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
              {headline}
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="space-y-20">
          {products.map((product, index) => (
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
                className={`relative bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl p-12 aspect-square flex items-center justify-center group ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-display)] text-text-main">
                    {product.name}
                  </h3>
                  <span className="text-gold font-semibold text-lg">
                    {product.price}
                  </span>
                </div>

                <p className="text-text-muted mb-6">{product.tagline}</p>

                <p className="text-text-muted/80 text-sm mb-8 leading-relaxed">
                  {product.description}
                </p>

                {/* Specs */}
                <ul className="space-y-3 mb-8">
                  {product.specs.map((spec, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm text-text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="spec-list">{spec}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-text-main hover:text-gold transition-colors group"
                >
                  View Specifications
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Environment CTA */}
        <div
          className={`mt-20 p-12 bg-bg-dark rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <div>
            <h3 className="text-xl md:text-2xl font-[family-name:var(--font-display)] text-white mb-2">
              Ready to equip your {environment.toLowerCase()}?
            </h3>
            <p className="text-white/60">
              Get a custom proposal tailored to your needs.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold text-bg-dark px-6 py-3 rounded-full font-semibold text-sm hover:bg-gold-hover transition-colors"
            >
              Request Catalog
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-transparent border border-white/20 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-white/5 transition-colors"
            >
              Speak to Specialist
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
