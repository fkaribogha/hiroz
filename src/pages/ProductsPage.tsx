import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from "lucide-react";
import type { Product, ProductCategory } from "../data/types";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";


interface ProductsPageProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  "All",
  "New Arrivals",
  "Classic Wears",
  "Best Deals",
  "Streetwear & Tees",
  "Footwear",
];

const ITEMS_PER_PAGE = 8;

export function ProductsPage({
  onSelectProduct,
  onQuickAdd,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const handleCategoryChange = (category: ProductCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setDropdownOpen(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="w-full bg-white pb-16 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Category Filter Dropdown */}
        <div ref={dropdownRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="flex items-center gap-2 rounded-lg py-2 pr-3 text-base font-medium text-black transition-colors hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-[#D9383A]"
          >
            <LayoutGrid className="h-5 w-5" strokeWidth={2} />
            <span className="whitespace-nowrap">{selectedCategory}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              aria-label="Filter by product category"
              className="absolute left-0 top-full z-30 mt-1 w-56 rounded-lg border border-neutral-200 bg-white py-1.5 shadow-xl"
            >
              {CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === category).length;
                const isSelected = category === selectedCategory;

                return (
                  <li key={category}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleCategoryChange(category)}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-neutral-100 font-bold text-[#D9383A]"
                          : "font-medium text-neutral-800 hover:bg-neutral-50"
                      }`}
                    >
                      <span>{category}</span>
                      <span className="tabular-nums text-xs text-neutral-400">
                        {count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Page Heading */}
        <h1 className="mt-6 mb-10 text-center text-xl font-bold uppercase tracking-wide text-black sm:mb-12 sm:text-2xl">
          {selectedCategory === "All" ? "ALL PRODUCTS" : selectedCategory}
        </h1>

        {/* 2-Column Product Grid */}
        <div className="mx-auto grid max-w-[1020px] grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-36 lg:gap-y-14">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
              aspectClass="aspect-[395/314]"
            />
          ))}
        </div>

        {/* Circular Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Product catalog pagination"
            className="mt-14 flex items-center justify-center gap-3.5 sm:mt-16"
          >
            {safePage >= 2 && (
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                aria-label="Previous page"
                className="flex h-10 w-10 items-center justify-center rounded-full text-black transition-colors hover:bg-neutral-100 hover:text-[#D9383A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A]"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
              </button>
            )}

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => {
                const isActive = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isActive ? "page" : undefined}
                    className={`tabular-nums flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9383A] ${
                      isActive
                        ? "bg-[#D9383A] text-white"
                        : "bg-black text-white hover:bg-neutral-800"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              },
            )}

            <button
              type="button"
              onClick={() =>
                handlePageChange(Math.min(totalPages, safePage + 1))
              }
              disabled={safePage >= totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full text-black transition-colors hover:bg-neutral-100 hover:text-[#D9383A] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}
