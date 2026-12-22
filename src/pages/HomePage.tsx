import { Handshake } from "lucide-react";
import type { Product } from "../data/types";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";

interface HomePageProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onSeeAllProducts: () => void;
}

export function HomePage({
  onSelectProduct,
  onQuickAdd,
  onSeeAllProducts,
}: HomePageProps) {
  const newArrivals = PRODUCTS.filter((p) => p.section === "new-arrivals");
  const classicWears = PRODUCTS.filter((p) => p.section === "classic-wears");
  const bestDeals = PRODUCTS.filter((p) => p.section === "best-deals");

  return (
    <main className="w-full bg-white">
      {/* Hero Christmas Sale Banner */}
      <section className="w-full pt-3">
        <button
          type="button"
          onClick={onSeeAllProducts}
          aria-label="Shop Christmas Sale up to 50% off"
          className="group relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A]"
        >
          <img
            src="/assets/hiroz/hero-christmas.png"
            alt="Special Offer: Hiroz Christmas Sale up to 50% off — Shop Now"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.008]"
          />
        </button>
      </section>

      {/* New Arrivals Section */}
      <section
        aria-labelledby="new-arrivals-heading"
        className="py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <h2
            id="new-arrivals-heading"
            className="mb-10 text-center text-xl font-bold uppercase tracking-wide text-black sm:mb-12 sm:text-2xl"
          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-36 lg:gap-y-14">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Classic Wears Banner + Grid */}
      <section
        aria-labelledby="classic-wears-heading"
        className="pb-12 sm:pb-16"
      >
        <div className="w-full bg-black py-4 text-center">
          <h2
            id="classic-wears-heading"
            className="text-lg font-bold uppercase tracking-wider text-white sm:text-xl"
          >
            CLASSIC WEARS
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-[1160px] px-6 sm:mt-14 sm:px-10">
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-36 lg:gap-y-14">
            {classicWears.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Best Deals Banner + Grid */}
      <section aria-labelledby="best-deals-heading" className="pb-14 sm:pb-20">
        <div className="flex w-full items-center justify-center gap-3 bg-black py-4">
          <Handshake className="h-7 w-7 text-[#D9383A]" strokeWidth={1.8} />
          <h2
            id="best-deals-heading"
            className="text-lg font-bold uppercase tracking-wider text-[#D9383A] sm:text-xl"
          >
            BEST DEALS
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-[1160px] px-6 sm:mt-14 sm:px-10">
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-36 lg:gap-y-14">
            {bestDeals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>

          <div className="mt-14 flex justify-center sm:mt-16">
            <button
              type="button"
              onClick={onSeeAllProducts}
              className="rounded-full bg-[#D9383A] px-11 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#bf2c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9383A] sm:text-base"
            >
              SEE ALL PRODUCTS
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
