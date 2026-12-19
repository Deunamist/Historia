
import type { ProductTypes } from "@/types/ProductTypes";

interface ProductGalleryProps {
  product: ProductTypes;
}

export default function ProductGallery({
  product,
}: ProductGalleryProps) {
  return (
    <section className="gallery-section">
      <div className="section-heading gallery-heading">
        <span className="eyebrow">04 — VISUAL COLLECTION</span>

        <h2>A Closer Look</h2>

        <p>
          Explore the details, textures, and character of this creation.
        </p>
      </div>

      <div className="product-gallery">
        {product.gallery.map((image, index) => (
          <div
            className={`gallery-image gallery-image-${index + 1}`}
            key={image}
          >
            <img
              src={image}
              alt={`${product.name} gallery ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}