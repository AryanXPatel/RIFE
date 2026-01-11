import Image from "next/image";

export interface ProductCardProps {
  name: string;
  price: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt?: string;
}

export function ProductCard({
  name,
  price,
  description,
  specs,
  image,
  imageAlt,
}: ProductCardProps) {
  return (
    <div className="group">
      {/* Product Image */}
      <div className="aspect-[4/3] bg-surface-subtle border border-border-subtle rounded-2xl p-8 mb-8 flex items-center justify-center relative overflow-hidden">
        <Image
          src={image}
          alt={imageAlt || name}
          width={400}
          height={300}
          className="w-3/4 h-3/4 object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="flex justify-between items-baseline mb-2">
        <h4 className="text-2xl font-[family-name:var(--font-display)] font-medium">
          {name}
        </h4>
        <span className="text-primary font-semibold">{price}</span>
      </div>

      <p className="text-text-muted mb-6">{description}</p>

      {/* Specs */}
      <ul className="space-y-2 text-sm text-text-muted border-l-2 border-primary/20 pl-4 mb-8">
        {specs.map((spec, index) => (
          <li key={index}>• {spec}</li>
        ))}
      </ul>

      {/* CTA */}
      <button className="text-text-main font-semibold border-b border-text-main pb-0.5 hover:text-primary hover:border-primary transition-colors">
        View Specifications
      </button>
    </div>
  );
}
