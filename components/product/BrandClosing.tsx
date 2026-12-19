
import type { ProductTypes } from "@/types/ProductTypes";

interface BrandClosingProps {
  product: ProductTypes;
}

export default function BrandClosing({
  product,
}: BrandClosingProps) {
  return (
    <section id="brand" className="brand-closing">
      <span className="eyebrow">THE STORY CONTINUES</span>

      <h2>{product.brand.name}</h2>

      <p>{product.brand.description}</p>

      <span className="brand-location">
        {product.brand.location}
      </span>

      <div className="brand-links">
        {product.brand.instagram && (
          <a
            href={product.brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        )}

        {product.brand.website && (
          <a
            href={product.brand.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Website
          </a>
        )}
      </div>

      <div className="closing-message">
        Every piece carries a story.
        <br />
        Thank you for being part of ours.
      </div>
    </section>
  );
}