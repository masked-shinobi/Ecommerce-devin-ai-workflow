import React from "react";
import { Card, Slider } from "@/components";
import { getCurrentUser } from "@/lib/auth/actions";
import { getAllProducts } from "@/lib/actions/product";
import { parseFilterParams } from "@/lib/utils/query";

const Home = async () => {
  const user = await getCurrentUser();

  // Get random products for slider
  const { products: sliderProducts } = await getAllProducts({
    genderSlugs: [],
    sizeSlugs: [],
    colorSlugs: [],
    brandSlugs: [],
    categorySlugs: [],
    priceRanges: [],
    sort: "random", // This should be implemented in your product actions
    page: 1,
    limit: 3
  });

  // Get latest products for the grid
  const { products } = await getAllProducts({
    genderSlugs: [],
    sizeSlugs: [],
    colorSlugs: [],
    brandSlugs: [],
    categorySlugs: [],
    priceRanges: [],
    sort: "newest",
    page: 1,
    limit: 4
  });

  // Convert products to slider slides
  const sliderSlides = sliderProducts.map((product, index) => {
    const price = product.minPrice !== null ? `$${product.minPrice.toFixed(2)}` : "Price on request";

    return {
      id: product.id,
      title: product.name,
      subtitle: product.subtitle || "Featured Product",
      description: `Discover this amazing ${product.name}. ${product.subtitle || 'Perfect for your collection.'}`,
      imageSrc: product.imageUrl || "/shoes/shoe-1.jpg",
      imageAlt: product.name,
      ctaText: "Shop Now",
      ctaHref: `/products/${product.id}`,
      price: price
    };
  });

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Hero Slider */}
      <section className="mb-12">
        <Slider
          slides={sliderSlides}
          autoPlay={true}
          autoPlayInterval={6000}
        />
      </section>

      {/* Latest Products */}
      <section aria-labelledby="latest" className="pb-12">
        <h2 id="latest" className="mb-6 text-heading-3 text-dark-900">
          Latest shoes
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => {
            const price =
              p.minPrice !== null && p.maxPrice !== null && p.minPrice !== p.maxPrice
                ? `$${p.minPrice.toFixed(2)} - $${p.maxPrice.toFixed(2)}`
                : p.minPrice !== null
                  ? p.minPrice
                  : undefined;
            return (
              <Card
                key={p.id}
                title={p.name}
                subtitle={p.subtitle ?? undefined}
                imageSrc={p.imageUrl ?? "/shoes/shoe-1.jpg"}
                price={price}
                href={`/products/${p.id}`}
                showAddToCart={true}
                productId={p.id}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default Home;