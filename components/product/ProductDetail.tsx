
import type { ProductTypes } from "@/types/ProductTypes";

interface ProductDetailsProps {
  product: ProductTypes;
}

export default function ProductDetails({
  product,
}: ProductDetailsProps) {
  return (
    <section id="details" className="details-section">
      <div className="details-image">
        <img src={product.heroImage} alt={product.name} />
      </div>

      <div className="details-content">
        <span className="eyebrow">03 — PRODUCT INFORMATION</span>

        <h2>Details & Characteristics</h2>

        <div className="detail-item">
          <span>Origin</span>
          <p>{product.details.origin}</p>
        </div>

        <div className="detail-item">
          <span>Materials</span>
          <p>{product.details.materials.join(", ")}</p>
        </div>

        <div className="detail-item">
          <span>Dimensions</span>
          <p>{product.details.dimensions}</p>
        </div>

        <div className="detail-item">
          <span>Characteristics</span>
          <ul>
            {product.details.characteristics.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}