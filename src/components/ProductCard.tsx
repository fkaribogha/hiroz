import { useState } from 'react';
import { Plus, ShoppingBag } from 'lucide-react';
import { formatNaira } from '../data/products';
import type { Product } from '../data/types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  aspectClass?: string;
}

export function ProductCard({
  product,
  onSelect,
  onQuickAdd,
  aspectClass = 'aspect-[450/358]',
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className={`relative w-full overflow-hidden bg-neutral-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A] ${aspectClass}`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-neutral-100 p-6 text-neutral-400">
            <ShoppingBag className="h-8 w-8" />
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {product.title}
            </span>
          </div>
        )}
      </button>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A]"
        >
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-tight text-black transition-colors duration-150 group-hover:text-[#D9383A]">
            {product.title}
          </h3>
          <div className="mt-1 flex items-center gap-3 tabular-nums">
            <span className="text-base sm:text-lg font-normal text-neutral-900">
              {formatNaira(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-base sm:text-lg font-normal text-neutral-400 line-through">
                {formatNaira(product.originalPrice)}
              </span>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onQuickAdd(product)}
          aria-label={`Quick add ${product.title} to cart`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black transition-colors duration-150 hover:bg-neutral-100 hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
        >
          <Plus className="h-6 w-6" strokeWidth={1.75} />
        </button>
      </div>
    </article>
  );
}