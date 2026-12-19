
import type { ProductTypes } from "@/types/ProductTypes";

interface ProductHeroProps {
  product: ProductTypes;
}

export default function ProductHero({
  product,
}: ProductHeroProps) {
  return (
    <section className="product-hero">
      <div className="hero-image-wrapper">
        <img
          src={product.heroImage}
          alt={product.name}
          className="hero-image"
        />

        <div className="hero-overlay">
          <span className="eyebrow">A STORY BY HISTORIA</span>
          <h1>{product.name}</h1>
          <p>{product.tagline}</p>
        </div>
      </div>

      <div className="hero-caption">
        <span>{product.brand.name}</span>
        <span>{product.brand.location}</span>
      </div>
    </section>
  );
}
