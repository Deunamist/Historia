export interface ProductStory {
  title: string;
  paragraphs: string[];
  image: string;
}

export interface ProductPromo {
  title: string;
  description: string;
  images: string[];
  video?: string;
}

export interface ProductDetails {
  materials: string[];
  origin: string;
  dimensions: string;
  characteristics: string[];
}

export interface Maker {
  name: string;
  role: string;
  biography: string;
  image: string;
}

export interface Brand {
  name: string;
  description: string;
  location: string;
  instagram?: string;
  website?: string;
}

export interface ProductTypes {
  slug: string;
  name: string;
  tagline: string;
  heroImage: string;

  story: ProductStory;
  productPromo: ProductPromo;
  details: ProductDetails;
  gallery: string[];
  maker: Maker;
  brand: Brand;
}
