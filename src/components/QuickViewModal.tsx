import { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingCart, X } from 'lucide-react';
import { formatNaira } from '../data/products';
import type { Product, ProductSize } from '../data/types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: ProductSize, quantity: number) => void;
  onCheckoutWhatsapp: (
    product: Product,
    size: ProductSize,
    quantity: number,
  ) => void;
  onViewFullDetails: (product: Product) => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onCheckoutWhatsapp,
  onViewFullDetails,
}: QuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState<ProductSize>('L');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setSelectedSize('L');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const thumbnails = product.gallery.slice(1, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, quantity);
    onClose();
  };

  const handleDirectCheckout = () => {
    onClose();
    onCheckoutWhatsapp(product, selectedSize, quantity);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Select size and options for ${product.title}`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-5 text-black shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-start">
          {/* Product Visuals */}
          <div className="md:col-span-5">
            <div className="aspect-[450/357] w-full overflow-hidden bg-neutral-100">
              <img
                src={selectedImage || product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {thumbnails.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                {thumbnails.map((thumbUrl, index) => {
                  const isActive = selectedImage === thumbUrl;
                  return (
                    <button
                      key={`${thumbUrl}-${index}`}
                      type="button"
                      onClick={() =>
                        setSelectedImage(isActive ? product.image : thumbUrl)
                      }
                      aria-label={`View ${product.title} variant ${index + 1}`}
                      className={`aspect-[210/166] w-full overflow-hidden bg-neutral-100 transition-all ${
                        isActive
                          ? 'ring-2 ring-[#D9383A] ring-offset-1'
                          : 'hover:opacity-90'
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

          {/* Product Details & Size / Quantity Controls */}
          <div className="md:col-span-7 md:pr-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {product.category}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-black sm:text-3xl">
              {product.title}
            </h2>

            <div className="mt-2 flex items-center gap-3 tabular-nums">
              <span className="text-xl font-normal text-neutral-900">
                {formatNaira(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg font-normal text-neutral-400 line-through">
                  {formatNaira(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-800">
                SIZE :
              </p>
              <div
                role="radiogroup"
                aria-label="Select size"
                className="mt-2.5 flex flex-wrap gap-2.5"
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
                      className={`h-11 min-w-[54px] rounded-lg border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A] ${
                        isSelected
                          ? 'border-[#D9383A] bg-[#D9383A] text-white'
                          : 'border-neutral-800 bg-white text-black hover:border-[#D9383A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:flex-nowrap">
              <div className="flex h-12 min-w-[132px] items-center justify-between rounded-lg border border-neutral-800 bg-white px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded text-black hover:bg-neutral-100"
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
                  className="flex h-9 w-9 items-center justify-center rounded text-black hover:bg-neutral-100"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex h-12 min-w-[190px] flex-1 items-center justify-between rounded-lg bg-black px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800 sm:text-sm"
              >
                <span>ADD TO CART</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                  <ShoppingCart className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </button>
            </div>

            {/* Checkout on WhatsApp */}
            <button
              type="button"
              onClick={handleDirectCheckout}
              className="mt-3.5 flex h-12 w-full items-center justify-center rounded-full bg-black text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-neutral-800 sm:text-sm"
            >
              CHECKOUT ON WHATSAPP
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onViewFullDetails(product);
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-600 underline underline-offset-4 transition-colors hover:text-[#D9383A]"
            >
              <span>View Full Product Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}