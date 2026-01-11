import Image from "next/image";
import { ProductCard, ProductCardProps } from "@/components/ui/product-card";
import { cn } from "@/lib/utils";

export interface EnvironmentSectionProps {
  id: string;
  label: string;
  title: string;
  description: string;
  products: ProductCardProps[];
  image: string;
  imageTitle: string;
  reversed?: boolean;
  bgClass?: string;
}

export function EnvironmentSection({
  id,
  label,
  title,
  description,
  products,
  image,
  imageTitle,
  reversed = false,
  bgClass = "bg-white",
}: EnvironmentSectionProps) {
  return (
    <section className={cn("relative border-b border-border-subtle", bgClass)} id={id}>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image Panel */}
        <div
          className={cn(
            "relative hidden lg:block h-full min-h-screen border-border-subtle",
            reversed
              ? "order-1 lg:order-2 border-l bg-white"
              : "border-r bg-surface-subtle"
          )}
        >
          <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-neutral-100">
              <Image
                src={image}
                alt={imageTitle}
                fill
                className="object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div
              className={cn(
                "absolute bottom-12 z-20",
                reversed ? "right-12 text-right" : "left-12"
              )}
            >
              <h3
                className={cn(
                  "text-4xl font-[family-name:var(--font-display)] font-bold",
                  reversed ? "text-text-main" : "text-white drop-shadow-md"
                )}
              >
                {imageTitle}
              </h3>
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div
          className={cn(
            "px-6 py-20 lg:py-32 lg:px-20 max-w-2xl mx-auto flex flex-col gap-32",
            reversed && "order-2 lg:order-1"
          )}
        >
          {/* Section Header */}
          <div>
            <span className="text-primary font-bold tracking-widest text-[11px] uppercase mb-4 block">
              {label}
            </span>
            <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium text-text-main mb-6 leading-tight">
              {title}
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              {description}
            </p>
          </div>

          {/* Products */}
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
