
import type { ProductTypes } from "@/types/ProductTypes";

interface ProductStoryProps {
  product: ProductTypes;
}

export default function ProductStory({
  product,
}: ProductStoryProps) {
  return (
    <section id="story" className="story-section">
      <div className="story-content">
        <span className="eyebrow">01 — THE STORY</span>

        <h2>{product.story.title}</h2>

        {product.story.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="story-image-wrapper">
        <img
          src={product.story.image}
          alt={`The story of ${product.name}`}
          className="story-image"
        />
      </div>
    </section>
  );
}