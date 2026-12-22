import { X } from 'lucide-react';

interface InfoModalProps {
  policyType: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export function InfoModal({ policyType, onClose }: InfoModalProps) {
  if (!policyType) return null;

  const isTerms = policyType === 'terms';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={isTerms ? 'Terms & Support' : 'Privacy Policy'}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md rounded-xl bg-white p-6 text-black shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <h2 className="text-base font-bold uppercase tracking-wide">
            {isTerms ? 'Terms & Support' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
          {isTerms ? (
            <>
              <p>
                All orders placed with <strong>Hiroz Boutique</strong> are confirmed directly via WhatsApp concierge before dispatch.
              </p>
              <p>
                Nationwide delivery takes 1–3 business days within Lagos and 3–5 business days across other states. Size exchanges are accepted within 7 days on unworn items with tags intact.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Hiroz Boutique</strong> respects your privacy. Your shopping bag is stored locally in your browser and is never sold or shared with third parties.
              </p>
              <p>
                Contact details entered during WhatsApp checkout are used solely to coordinate order delivery and customer support.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-black py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800"
        >
          Close
        </button>
      </div>
    </div>
  );
}