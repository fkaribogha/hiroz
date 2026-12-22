import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { CartItem, PageView, Product, ProductSize } from "./data/types";
import { PRODUCTS } from "./data/products";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";
import { Footer } from "./components/Footer";
import { BuyTemplateButton } from "./components/BuyTemplateButton";
import { CartDrawer } from "./components/CartDrawer";
import { SearchModal } from "./components/SearchModal";
import { CheckoutModal } from "./components/CheckoutModal";
import { InfoModal } from "./components/InfoModal";
import { QuickViewModal } from "./components/QuickViewModal";


const CART_STORAGE_KEY = "hiroz_boutique_cart_v1";

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    PRODUCTS.find((p) => p.id === "anesthesia-graphic-tee") ?? PRODUCTS[0],
  );
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const [checkoutItems, setCheckoutItems] = useState<CartItem[] | null>(null);
  const [checkoutFromCart, setCheckoutFromCart] = useState(false);
  const [policyModal, setPolicyModal] = useState<"terms" | "privacy" | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#/product/")) {
        const id = hash.replace("#/product/", "");
        const found = PRODUCTS.find((p) => p.id === id);
        if (found) {
          setSelectedProduct(found);
          setActivePage("details");
          return;
        }
      }
      if (hash === "#/products") {
        setActivePage("products");
        return;
      }
      if (hash === "#/" || hash === "") {
        setActivePage("home");
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const navigateTo = useCallback((page: PageView) => {
    setActivePage(page);
    if (page === "home") {
      window.location.hash = "#/";
    } else if (page === "products") {
      window.location.hash = "#/products";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setActivePage("details");
    window.location.hash = `#/product/${product.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, size: ProductSize = "L", quantity = 1) => {
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.productId === product.id && item.size === size,
        );
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            size,
            quantity,
          },
        ];
      });
      showToast(`Added ${quantity}× ${product.title} (${size}) to bag`);
    },
    [showToast],
  );

  const handleQuickAdd = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  const handleUpdateQty = useCallback(
    (productId: string, size: ProductSize, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const handleRemoveItem = useCallback(
    (productId: string, size: ProductSize) => {
      setCart((prev) =>
        prev.filter(
          (item) => !(item.productId === productId && item.size === size),
        ),
      );
    },
    [],
  );

  const handleDirectWhatsappCheckout = useCallback(
    (product: Product, size: ProductSize, quantity: number) => {
      setCheckoutFromCart(false);
      setCheckoutItems([
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          size,
          quantity,
        },
      ]);
    },
    [],
  );

  const handleCartCheckout = useCallback(() => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setCheckoutFromCart(true);
    setCheckoutItems(cart);
  }, [cart]);

  const handleOrderConfirmed = useCallback(() => {
    if (checkoutFromCart) {
      setCart([]);
    }
  }, [checkoutFromCart]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar
        activePage={activePage}
        cartCount={cartCount}
        onNavigate={navigateTo}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <div className="flex-1">
        {activePage === "home" && (
          <HomePage
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
            onSeeAllProducts={() => navigateTo("products")}
          />
        )}

        {activePage === "products" && (
          <ProductsPage
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {activePage === "details" && (
          <ProductDetailsPage
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onCheckoutWhatsapp={handleDirectWhatsappCheckout}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}
      </div>

      <Footer onOpenPolicy={setPolicyModal} />

      <BuyTemplateButton />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCartCheckout}
        onBrowseAll={() => navigateTo("products")}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      <CheckoutModal
        isOpen={Boolean(checkoutItems)}
        items={checkoutItems ?? []}
        onClose={() => setCheckoutItems(null)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <InfoModal
        policyType={policyModal}
        onClose={() => setPolicyModal(null)}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onCheckoutWhatsapp={handleDirectWhatsappCheckout}
        onViewFullDetails={handleSelectProduct}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg bg-black px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D9383A] text-white">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-2 underline underline-offset-2 text-[#D9383A] hover:text-red-400"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
