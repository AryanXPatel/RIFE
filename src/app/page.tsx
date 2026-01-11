import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { EnvironmentsGrid } from "@/components/sections/environments-grid";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { InnovationSpotlight } from "@/components/sections/innovation-spotlight";
import { TrustSection } from "@/components/sections/trust-section";
import { CTASection } from "@/components/sections/cta-section";

// Real RIFE Healthcare Products
const healthcareProducts = [
  {
    id: "hsc-dm",
    name: "Computer Medical Cart (HSC-DM)",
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
  },
  {
    id: "hsc-03g",
    name: "Dual Monitor Medical Cart (HSC-03G)",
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
  },
];

// Real RIFE Corporate Products
const corporateProducts = [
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
  },
];

// Real RIFE Education Products
const educationProducts = [
  {
    id: "mct09",
    name: "Mobile Computer Cart (MCT09)",
    price: "₹25,500",
    tagline: "Portable computing solution.",
    description:
      "Mobile computer cart designed for educational institutions. Enables flexible learning environments with exceptional mobility and durability.",
    specs: [
      "Lightweight design",
      "Quick-lock wheels",
      "Compact footprint",
      "Cable management",
    ],
    image: "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
  },
];

// Real RIFE Hospitality Products
const hospitalityProducts = [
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
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <Header />

      <main className="w-full">
        {/* Hero - Dark, Cinematic with Background Image */}
        <HeroSection />

        {/* Environments Grid - Light */}
        <EnvironmentsGrid />

        {/* Healthcare Products - Light */}
        <ProductShowcase
          id="healthcare"
          environment="Healthcare"
          headline="Sterile precision, human flexibility."
          description="Healthcare demands equipment that meets rigorous hygiene standards without sacrificing mobility. Our medical line brings critical data to the point of care, silently and reliably."
          heroImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
          products={healthcareProducts}
        />

        {/* Corporate Products - Light Subtle */}
        <ProductShowcase
          id="corporate"
          environment="Corporate"
          headline="Where productivity meets posture."
          description="In the high-stakes world of professional work, static is the enemy. Our corporate collection empowers teams with effortless adjustment, allowing for seamless transitions between focus and collaboration."
          heroImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
          products={corporateProducts}
          reversed
        />

        {/* Education Products - Light */}
        <ProductShowcase
          id="education"
          environment="Education"
          headline="Secure charging, seamless learning."
          description="Modern education runs on technology. Our solutions ensure devices are charged, secure, and ready for the next lesson."
          heroImage="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
          products={educationProducts}
        />

        {/* Hospitality Products - Light Subtle */}
        <ProductShowcase
          id="hospitality"
          environment="Hospitality"
          headline="Intelligence at your service."
          description="Guest experience begins at first contact. Our hospitality solutions blend seamlessly into luxury environments while delivering cutting-edge AI-powered functionality."
          heroImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
          products={hospitalityProducts}
          reversed
        />

        {/* Innovation Spotlight - Dark, Theatrical */}
        <InnovationSpotlight />

        {/* Trust Section - Light */}
        <TrustSection />

        {/* Final CTA with Contact Form - Dark */}
        <CTASection />
      </main>

      {/* Footer - Dark */}
      <Footer />
    </div>
  );
}
