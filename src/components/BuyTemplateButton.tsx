const WHATSAPP_NUMBER = '2348153691027';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello, I would like you to build an online shop for my brand with the Hiroz Boutique template (₦120,000).',
);

export function BuyTemplateButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy this template for ₦450,000 on WhatsApp"
      className="group fixed right-0 bottom-20 z-30 flex flex-col items-center overflow-hidden rounded-l-full border border-r-0 border-white/25 bg-black/70 px-3.5 py-2.5 pl-5 text-white shadow-[0_8px_30px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-all duration-200 ease-out hover:bg-black/80 hover:pr-5 hover:shadow-[0_12px_36px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A] sm:bottom-24 sm:px-5 sm:py-3.5 sm:pl-7 sm:hover:pr-6"
    >
      {/* Subtle glass sheen overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/15 via-white/5 to-transparent"
      />

      <div className="relative flex items-center gap-2 sm:gap-2.5">
        {/* WhatsApp Speech Bubble Icon */}
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
          aria-hidden="true"
        >
          <path
            d="M16 3C9.373 3 4 8.21 4 14.636c0 2.275.676 4.4 1.842 6.197L4.2 27.8l7.29-1.855A12.22 12.22 0 0 0 16 26.273c6.627 0 12-5.21 12-11.637C28 8.21 22.627 3 16 3z"
            fill="#25D366"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M12.6 10.6c-.25-.55-.52-.56-.76-.57-.2-.01-.42-.01-.65-.01-.22 0-.59.08-.9.41-.31.33-1.18 1.13-1.18 2.75 0 1.62 1.21 3.19 1.38 3.41.17.22 2.33 3.63 5.75 4.94 2.84 1.09 3.42.87 4.04.82.62-.06 1.99-.79 2.27-1.56.28-.77.28-1.43.2-1.57-.09-.14-.31-.22-.65-.38-.34-.17-1.99-.96-2.3-1.07-.31-.11-.53-.17-.76.16-.22.33-.87 1.07-1.07 1.29-.2.22-.39.25-.73.08-.34-.17-1.42-.51-2.71-1.63-1-.87-1.68-1.95-1.88-2.28-.2-.33-.02-.51.15-.67.15-.15.34-.39.5-.58.17-.19.22-.33.34-.55.11-.22.06-.41-.03-.58-.08-.17-.74-1.78-1.03-2.42z"
            fill="#FFFFFF"
          />
        </svg>

        <div className="flex flex-col leading-[1.08]">
          <span className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-white sm:text-[13px]">
            BUY THIS
          </span>
          <span className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-white sm:text-[13px]">
            TEMPLATE
          </span>
        </div>
      </div>

      <span className="tabular-nums relative mt-1 whitespace-nowrap text-[13px] font-medium tracking-[0.14em] text-white/95 sm:mt-1.5 sm:text-[15px]">
        ₦120,000
      </span>
    </a>
  );
}