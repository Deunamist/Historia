
import type { ProductTypes } from "@/types/ProductTypes";

interface ProductPromoProps {
  product: ProductTypes;
}

export default function ProductPromo({
  product,
}: ProductPromoProps) {
  return (
    <section id="product-promo" className="craft-section">
      <div className="section-heading">
        <span className="eyebrow">02 — THE PROCESS</span>

        <h2>{product.productPromo.title}</h2>

        <p>{product.productPromo.description}</p>
      </div>

      <div className="craft-gallery">
        {product.productPromo.images.map((image, index) => (
          <div
            key={image}
            className={`craft-image craft-image-${index + 1}`}
          >
            <img
              src={image}
              alt={`${product.name} production process ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
