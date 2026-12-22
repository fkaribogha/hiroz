import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { formatNaira } from '../data/products';
import type { CartItem } from '../data/types';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: () => void;
}

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmedOrderRef, setConfirmedOrderRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.title} (Size ${item.size}) — ${formatNaira(
        item.price * item.quantity,
      )}`,
  );

  const orderMessage = [
    'Hello Hiroz Boutique, I would like to place an order:',
    '',
    ...lines,
    '',
    `Total: ${formatNaira(total)}`,
    customerName.trim() ? `Name: ${customerName.trim()}` : null,
    deliveryAddress.trim() ? `Delivery Address: ${deliveryAddress.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n');

  const whatsappUrl = `https://wa.me/2348000000000?text=${encodeURIComponent(
    orderMessage,
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const handleConfirmInApp = () => {
    const ref = `HRZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderRef(ref);
    onOrderConfirmed();
  };

  const handleResetAndClose = () => {
    setConfirmedOrderRef(null);
    setCustomerName('');
    setDeliveryAddress('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout on WhatsApp"
    >
      <div
        className="absolute inset-0"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl bg-white p-6 text-black shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="h-5 w-5 text-[#D9383A]" />
            <h2 className="text-lg font-bold uppercase tracking-wide">
              Checkout on WhatsApp
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close checkout"
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrderRef ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-bold uppercase">
              Order {confirmedOrderRef} Ready
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Your Hiroz Boutique order summary has been prepared. Send it via WhatsApp to finalize dispatch.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800"
              >
                Open WhatsApp Chat
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-neutral-100"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="max-h-40 overflow-y-auto rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 text-sm">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center justify-between py-1"
                >
                  <span className="font-medium text-neutral-800">
                    {item.quantity}x {item.title}{' '}
                    <span className="text-neutral-500">({item.size})</span>
                  </span>
                  <span className="tabular-nums font-semibold">
                    {formatNaira(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-neutral-200 pt-2 font-bold">
                <span>TOTAL</span>
                <span className="tabular-nums">{formatNaira(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-neutral-600"
                >
                  Your Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Optional"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold uppercase tracking-wide text-neutral-600"
                >
                  Delivery City / Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="e.g. Lekki Phase 1, Lagos"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmInApp}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-neutral-800"
              >
                Send Order on WhatsApp
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-neutral-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Text
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}