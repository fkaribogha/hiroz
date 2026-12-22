import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import type { PageView } from '../data/types';

interface NavbarProps {
  activePage: PageView;
  cartCount: number;
  onNavigate: (page: PageView) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  activePage,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  const handleMobileNav = (page: PageView) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black text-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-10">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleMobileNav('home')}
          aria-label="Hiroz Boutique Home"
          className="group flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9383A]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D92D2E] transition-transform duration-150 group-hover:scale-105">
            <svg
              viewBox="0 0 64 32"
              className="w-10 -rotate-6"
              aria-hidden="true"
            >
              <text
                x="50%"
                y="23"
                textAnchor="middle"
                fill="#111111"
                style={{
                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  fontSize: '23px',
                  fontWeight: 700,
                  fontStyle: 'italic',
                  letterSpacing: '-0.5px',
                }}
              >
                hiroz
              </text>
            </svg>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex"
        >
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-150 hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            <Search className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 text-base font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9383A] ${
              activePage === 'home'
                ? 'text-[#D9383A]'
                : 'text-white hover:text-[#D9383A]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onNavigate('products')}
            className={`whitespace-nowrap shrink-0 text-base font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9383A] ${
              activePage === 'products'
                ? 'text-[#D9383A]'
                : 'text-white hover:text-[#D9383A]'
            }`}
          >
            All Products
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-150 hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={2} />
            {cartCount > 0 && (
              <span className="tabular-nums absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9383A] px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </nav>

        {/* Mobile Controls (Search, Cart, Hamburger Menu) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            aria-label="Search products"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            <Search className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCart();
            }}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={2} />
            {cartCount > 0 && (
              <span className="tabular-nums absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9383A] px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-neutral-800 bg-black px-5 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleMobileNav('home')}
              className={`flex h-12 items-center justify-between rounded-lg px-3 text-left text-base font-bold transition-colors ${
                activePage === 'home'
                  ? 'bg-neutral-900 text-[#D9383A]'
                  : 'text-white hover:bg-neutral-900 hover:text-[#D9383A]'
              }`}
            >
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => handleMobileNav('products')}
              className={`flex h-12 items-center justify-between rounded-lg px-3 text-left text-base font-bold transition-colors ${
                activePage === 'products'
                  ? 'bg-neutral-900 text-[#D9383A]'
                  : 'text-white hover:bg-neutral-900 hover:text-[#D9383A]'
              }`}
            >
              <span>All Products</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="flex h-12 items-center justify-between rounded-lg px-3 text-left text-base font-bold text-white transition-colors hover:bg-neutral-900 hover:text-[#D9383A]"
            >
              <span>Search Catalog</span>
              <Search className="h-4 w-4 text-neutral-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="flex h-12 items-center justify-between rounded-lg px-3 text-left text-base font-bold text-white transition-colors hover:bg-neutral-900 hover:text-[#D9383A]"
            >
              <span>Shopping Bag</span>
              <span className="tabular-nums text-sm font-semibold text-neutral-400">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}