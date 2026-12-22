import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product, ProductSize } from "../data/types";
import { formatNaira, PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";

interface ProductDetailsPageProps {
  product: Product;
  onAddToCart: (product: Product, size: ProductSize, quantity: number) => void;
  onCheckoutWhatsapp: (
    product: Product,
    size: ProductSize,
    quantity: number,
  ) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductDetailsPage({
  product,
  onAddToCart,
  onCheckoutWhatsapp,
  onSelectProduct,
  onQuickAdd,
}: ProductDetailsPageProps) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState<ProductSize>("L");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(product.image);
    setSelectedSize("L");
    setQuantity(1);
  }, [product]);

  // Display 2 thumbnail options below main image (excluding whichever is main, or the secondary gallery images)
  const thumbnails = product.gallery.slice(1, 3);

  const relatedProducts = product.relatedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 3);

  return (
    <main className="w-full bg-white pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Gallery */}
          <div className="lg:col-span-5">
            <div className="aspect-[450/357] w-full overflow-hidden bg-neutral-100">
              <img
                src={selectedImage}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-opacity duration-200"
              />
            </div>

            {thumbnails.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4">
                {thumbnails.map((thumbUrl, index) => {
                  const isActive = selectedImage === thumbUrl;
                  return (
                    <button
                      key={`${thumbUrl}-${index}`}
                      type="button"
                      onClick={() =>
                        setSelectedImage(isActive ? product.image : thumbUrl)
                      }
                      aria-label={`View ${product.title} angle ${index + 2}`}
                      className={`aspect-[210/166] w-full overflow-hidden bg-neutral-100 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#D9383A] ${
                        isActive
                          ? "ring-2 ring-[#D9383A] ring-offset-2"
                          : "hover:opacity-90"
                      }`}
                    >
                      <img
                        src={thumbUrl}
                        alt={`${product.title} variant ${index + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold uppercase tracking-tight text-black sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-2.5 flex items-center gap-3 tabular-nums">
              <span className="text-2xl font-normal text-neutral-900">
                {formatNaira(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xl font-normal text-neutral-400 line-through">
                  {formatNaira(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-7">
              <p className="text-sm font-medium uppercase tracking-wide text-neutral-800">
                SIZE :
              </p>

              <div
                role="radiogroup"
                aria-label="Select size"
                className="mt-3 flex flex-wrap gap-3"
              >
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 min-w-[66px] rounded-lg border px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A] ${
                        isSelected
                          ? "border-[#D9383A] bg-[#D9383A] text-white"
                          : "border-neutral-800 bg-white text-black hover:border-[#D9383A]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:flex-nowrap">
              <div className="flex h-12 min-w-[146px] items-center justify-between rounded-lg border border-neutral-800 bg-white px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded text-black transition-colors hover:bg-neutral-100"
                >
                  <Minus className="h-4 w-4" strokeWidth={2} />
                </button>
                <span className="tabular-nums text-base font-medium text-black">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded text-black transition-colors hover:bg-neutral-100"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(product, selectedSize, quantity)}
                className="flex h-12 min-w-[220px] flex-1 items-center justify-between rounded-lg bg-black px-5 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A]"
              >
                <span>ADD TO CART</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                  <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                </span>
              </button>
            </div>

            {/* Checkout on WhatsApp */}
            <button
              type="button"
              onClick={() =>
                onCheckoutWhatsapp(product, selectedSize, quantity)
              }
              className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-black text-sm font-medium uppercase tracking-widest text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A]"
            >
              CHECKOUT ON WHATSAPP
            </button>
          </div>
        </div>

        {/* You May Also Like Section */}
        <section aria-labelledby="related-heading" className="mt-20">
          <h2
            id="related-heading"
            className="mb-8 text-xl font-bold uppercase tracking-wide text-black sm:text-2xl"
          >
            YOU MAY ALSO LIKE
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
                aspectClass="aspect-[395/314]"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
