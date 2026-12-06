"use client";

import { Check } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CartDialog } from "./CartDialog";
import { CookieNotice } from "./CookieNotice";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ProductDialog } from "./ProductDialog";
import { SearchDialog } from "./SearchDialog";
import {
  AccountsCta,
  AffiliateSection,
  BrowseCategories,
  Footer,
  ReviewsAndFaq,
  TrustBar,
  TrendingProducts,
  WhySection,
} from "./sections";
import { categories, products } from "./data";
import type { CartItem, CartLine, Product, ProductVariant } from "./types";

const CART_KEY = "ascent-cart-v1";

function readCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === "object" &&
        line !== null &&
        typeof (line as CartLine).productId === "string" &&
        typeof (line as CartLine).variantId === "string" &&
        typeof (line as CartLine).quantity === "number",
    );
  } catch {
    return [];
  }
}

function useAscentReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".ascent-reveal"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export function Storefront() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [productOpen, setProductOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useAscentReveal();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCart(readCart());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("game");
    if (!requested || !categories.some((category) => category.id === requested)) return;
    const timer = window.setTimeout(() => setActiveCategory(requested), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  const cartItems = useMemo<CartItem[]>(() => {
    return cart.flatMap((line) => {
      const match = products.find((item) => item.id === line.productId);
      const variant = match?.variants.find((item) => item.id === line.variantId);
      if (!match || !variant) return [];
      return [
        {
          key: `${line.productId}:${line.variantId}`,
          product: match,
          variant,
          quantity: line.quantity,
          lineTotal: variant.price * line.quantity,
        },
      ];
    });
  }, [cart]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const openProduct = (nextProduct: Product) => {
    setSearchOpen(false);
    setCartOpen(false);
    setProduct(nextProduct);
    setProductOpen(true);
  };

  const openCart = () => {
    setProductOpen(false);
    setSearchOpen(false);
    setCartOpen(true);
  };

  const addToCart = (nextProduct: Product, variant: ProductVariant, quantity: number) => {
    setCart((current) => {
      const existing = current.find(
        (line) => line.productId === nextProduct.id && line.variantId === variant.id,
      );
      if (existing) {
        return current.map((line) =>
          line === existing ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line,
        );
      }
      return [
        ...current,
        { productId: nextProduct.id, variantId: variant.id, quantity: Math.min(99, quantity) },
      ];
    });
    setProductOpen(false);
    notify(`${nextProduct.name} (${variant.label}) added to cart`);
  };

  const buyNow = (nextProduct: Product, variant: ProductVariant, quantity: number) => {
    setCart((current) => {
      const existing = current.find(
        (line) => line.productId === nextProduct.id && line.variantId === variant.id,
      );
      if (existing) {
        return current.map((line) =>
          line === existing ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line,
        );
      }
      return [
        ...current,
        { productId: nextProduct.id, variantId: variant.id, quantity: Math.min(99, quantity) },
      ];
    });
    setProductOpen(false);
    setCartOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    setCart((current) =>
      current.map((line) =>
        `${line.productId}:${line.variantId}` === key
          ? { ...line, quantity: Math.max(1, Math.min(99, quantity)) }
          : line,
      ),
    );
  };

  const removeLine = (key: string) => {
    const [productId] = key.split(":");
    const removed = products.find((item) => item.id === productId);
    setCart((current) => current.filter((line) => `${line.productId}:${line.variantId}` !== key));
    if (removed) notify(`${removed.name} removed from cart`);
  };

  const selectCategory = (id: string | null) => {
    setActiveCategory(id);
    window.requestAnimationFrame(() => {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <Header cartCount={cartCount} onOpenCart={openCart} onOpenSearch={() => setSearchOpen(true)} />

      <div id="content">
        <Hero />
        <TrendingProducts
          onOpen={openProduct}
          activeCategory={activeCategory}
          onClearCategory={() => selectCategory(null)}
        />
        <BrowseCategories activeCategory={activeCategory} onSelectCategory={selectCategory} />
        <AccountsCta />
        <WhySection onOpen={openProduct} />
        <AffiliateSection />
        <ReviewsAndFaq />
      </div>

      <Footer />
      <TrustBar />

      <ProductDialog
        key={productOpen ? `product-${product?.id ?? "open"}` : "product-closed"}
        product={product}
        open={productOpen}
        onClose={() => setProductOpen(false)}
        onAdd={addToCart}
        onBuyNow={buyNow}
      />
      <CartDialog
        open={cartOpen}
        items={cartItems}
        total={total}
        onClose={() => setCartOpen(false)}
        onQuantity={updateQuantity}
        onRemove={removeLine}
      />
      <SearchDialog
        key={searchOpen ? "search-open" : "search-closed"}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProduct={openProduct}
      />

      <CookieNotice />

      <div aria-live="polite" role="status">
        {toast ? (
          <div className="ascent-toast" key={toast.id}>
            <Check className="w-4 h-4 text-emerald-400" />
            {toast.message}
          </div>
        ) : null}
      </div>
    </>
  );
}
