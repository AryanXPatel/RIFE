"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Environment {
  id: string;
  name: string;
  tagline: string;
  image: string;
  href: string;
}

const environments: Environment[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    tagline: "Sterile precision, human flexibility",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJDnz2wAE8HtFDK21nsorLwRKO5c0x7bCNscEpPsYKllfyMwy8vVFaBNROB9of47A0IWJEULhy7fiowXBJrlmfNDk17fFrdZVLPBkYCrF-v3SXqf4m_9qXblunm8eDpYS7526NTi03hlAfUuxH2l3XLulYsqzVfoDrf1fbnjXveolUb-n8rI6iPGT7fBRfnlPBUSOnrpUM6Dy2tYq4fkAStd_KC67RFbkD9QSL48EgQeiG5gxzPGZEISmXwn9ot8ZRz4tbFrwCDQ",
    href: "#healthcare",
  },
  {
    id: "corporate",
    name: "Corporate",
    tagline: "Where productivity meets posture",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO0KwCQbLS3Q6_MbXoi6OCBWKHJuh6IpSi87cLYO3SAOoG54OqHxcAQt_5ooy8YoaO9RSIXaUWp4OdakeqS6nBQ1FzTXMA4Lz7VOyGNcOkWLV6xBobXr2jofZEjBu1CmWFJTiJEhJRABr_096ApzoS54ol2GWmQO2UeOiqLolX30tnNf9Cj1ckJy2hB_CHlvJD0xOgXVsx33ZLqhrKqfsfcZkN3KZNY5AnXo4NFx_67JbD0uSno4X1tqVC3Y5hSy00y577MpIpIQ",
    href: "#corporate",
  },
  {
    id: "education",
    name: "Education",
    tagline: "Secure charging, seamless learning",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDsViCi3ucUonlkCATHE8onm1TchYRrkaTfmfeweaxaHv85TA--CiRkQGmnPy-aIcpjTrQwMXyULlE8jq6SmOiAWURddXwZy5iE5VUEN2uyn_p-SQa9nPNUHrVcsCPIGhiD4P2jrj_NH416YiYs8Yh_Zkl0xxQjtiwjBciJz7S5pMKftS3uu0WedF008GPLM3ZZ6MY3gQ5siLmUQv8kOvEZFdI6rzSdtMcD4Xsi_2AIZzVrPsdm-0E5_C9VwekFrAnWShtUECkpQ",
    href: "#education",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    tagline: "Intelligence at your service",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6Q7pKoUzZJnojXjEjEsAMkGmvnH-KtLbExtdHfA3yo-SmhZwjR7xBOFTMijF3juIFhB6gNR1Kwdhq3vv8Qt0xkoCJvuFc6EBcShp6kWHrtKGsBezG7ZBcYARM5U9OmWULJ18GDBTXOcxU0M4NE3oUuGa3dDX-gN1_XD1zvIRnT_Ys9mCJ41aVAuyy5MnXvtWNM7t8s0OkA_Aj4ONCTGfzEHt1FzQy3fTnXMDZs-B9u6B-ZRwqP2MUAJ0k5mR86vFV8vs_JsYYDg",
    href: "#hospitality",
  },
];

export function EnvironmentsGrid() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="light-section py-24 md:py-32"
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
            Solutions
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
            Environments we transform
          </h2>
          <p className="text-lg text-text-muted max-w-2xl">
            From hospital corridors to corporate boardrooms, our precision
            infrastructure adapts to your world.
          </p>
        </div>

        {/* Environment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {environments.map((env, index) => (
            <a
              key={env.id}
              href={env.href}
              className={`group relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${150 + index * 100}ms` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={env.image}
                  alt={env.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:from-black/70 transition-all duration-500" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-display)] text-white mb-2">
                  {env.name}
                </h3>
                <p className="text-white/70 text-sm md:text-base mb-4">
                  {env.tagline}
                </p>
                <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>Explore</span>
                  <ArrowRight className="size-4" />
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-white/20 group-hover:border-gold/50 transition-colors duration-500" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
