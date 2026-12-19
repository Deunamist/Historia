import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import ProductHero from "@/components/product/ProductHero";
import ProductStory from "@/components/product/ProductStory";
import ProductPromo from "@/components/product/ProductPromo";
import ProductDetails from "@/components/product/ProductDetail";
import ProductGallery from "@/components/product/ProductGallery";
import MakerProfile from "@/components/product/MakerProfile";
import BrandClosing from "@/components/product/BrandClosing";

import { products } from "@/data/ProductData";

export default function Home() {
  const product = products[0];

  return (
    <main>
      <Navbar brandName={product.brand.name} />

      <ProductHero product={product} />
      <ProductStory product={product} />
      <ProductPromo product={product} />
      <ProductDetails product={product} />
      <ProductGallery product={product} />
      <MakerProfile product={product} />
      <BrandClosing product={product} />

      <Footer
        brandName={product.brand.name}
        location={product.brand.location}
      />
    </main>
  );
}