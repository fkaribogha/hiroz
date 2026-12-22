import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatNaira } from '../data/products';
import type { CartItem } from '../data/types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: CartItem['size'], delta: number) => void;
  onRemoveItem: (productId: string, size: CartItem['size']) => void;
  onCheckout: () => void;
  onBrowseAll: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onBrowseAll,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-black shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold uppercase tracking-wide">
              Shopping Bag
            </h2>
            <span className="tabular-nums text-xs font-medium text-neutral-500">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 text-base font-bold uppercase text-black">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-neutral-500">
                Explore our new arrivals, classic wears, and seasonal deals to add items.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseAll();
                }}
                className="mt-6 rounded-full bg-[#D9383A] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c02d2f]"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 py-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-24 w-24 shrink-0 bg-neutral-100 object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold uppercase text-black">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          Size: <span className="font-semibold text-black">{item.size}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1 text-neutral-400 transition-colors hover:text-[#D9383A]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.size, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-neutral-700 hover:text-black"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums min-w-7 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.size, 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-neutral-700 hover:text-black"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-semibold text-black">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-200 bg-neutral-50 px-6 py-5">
            <div className="flex items-center justify-between text-base font-bold">
              <span>SUBTOTAL</span>
              <span className="tabular-nums">{formatNaira(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-neutral-500">
              Delivery calculated at WhatsApp order confirmation.
            </p>
            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-black text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-neutral-800"
            >
              CHECKOUT ON WHATSAPP
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}