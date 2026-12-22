interface FooterProps {
  onOpenPolicy: (type: 'terms' | 'privacy') => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-8 sm:px-10">
        <p className="text-center text-xs sm:text-sm font-bold tracking-wide text-white">
          © 2026 Hiroz Boutique | All rights reserved
        </p>

        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-neutral-300 sm:flex-row">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="underline underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#D9383A]"
            >
              Terms &amp; Support
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="underline underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#D9383A]"
            >
              Privacy Policy
            </button>
          </div>

          <p className="text-xs text-neutral-300">
            Designed &amp; Created by{' '}
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="font-semibold text-[#D9383A] underline underline-offset-2 transition-colors hover:text-red-400"
            >
              Fkay Aribogha
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}