
import type { ProductTypes } from "@/types/ProductTypes";

interface MakerProfileProps {
  product: ProductTypes;
}

export default function MakerProfile({
  product,
}: MakerProfileProps) {
  return (
    <section id="maker" className="maker-section">
      <div className="maker-image">
        <img
          src={product.maker.image}
          alt={product.maker.name}
        />
      </div>

      <div className="maker-content">
        <span className="eyebrow">05 — THE MAKER</span>

        <h2>Meet the Hands Behind the Story</h2>

        <h3>{product.maker.name}</h3>

        <span className="maker-role">
          {product.maker.role}
        </span>

        <p>{product.maker.biography}</p>
      </div>
    </section>
  );
}