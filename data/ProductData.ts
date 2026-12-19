
import type { ProductTypes } from "@/types/ProductTypes";

export const products: ProductTypes[] = [
  {
    slug: "woven-rattan-basket",
    name: "Woven Rattan Basket",
    tagline: "A story woven through generations.",
    heroImage:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1800",

    story: {
      title: "The Story Behind",
      paragraphs: [
        "Every handmade creation carries a story. A story of patience, tradition, and the hands that carefully transform natural materials into something meaningful.",
        "Inspired by the rich heritage of Indonesian craftsmanship, this woven rattan basket represents the relationship between nature, culture, and everyday living.",
        "Through every weave and every detail, this piece reflects the knowledge passed down through generations of artisans. It is more than an object. It is a small part of a much larger cultural story.",
      ],
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    },

    productPromo: {
      title: "The Art of Weaving",
      description:
        "Each piece is carefully shaped by skilled hands. Natural rattan is selected, prepared, and woven using techniques that have been preserved through generations.",
      images: [
        "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1200",
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200",
      ],
    },

    details: {
      materials: ["Natural Rattan", "Organic Fiber"],
      origin: "Bali, Indonesia",
      dimensions: "30 × 25 × 20 cm",
      characteristics: [
        "Handcrafted by local artisans",
        "Made from natural materials",
        "Unique woven patterns",
        "Each piece has its own character",
      ],
    },

    gallery: [
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200",
    ],

    maker: {
      name: "Local Artisan Community",
      role: "Traditional Craft Makers",
      biography:
        "Behind every creation is a community of artisans dedicated to preserving traditional weaving techniques. Their knowledge, patience, and creativity bring natural materials to life.",
      image:
        "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200",
    },

    brand: {
      name: "Historia Craft Studio",
      description:
        "Preserving stories and cultural heritage through meaningful handmade products.",
      location: "Bali, Indonesia",
      instagram: "https://instagram.com/",
      website: "https://example.com",
    },
  },
];

export function getProductBySlug(
  slug: string
): ProductTypes | undefined {
  return products.find((product) => product.slug === slug);
}
