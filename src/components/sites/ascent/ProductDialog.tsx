"use client";

/* eslint-disable @next/next/no-img-element */

import { Check, Minus, Plus, Shield, ShoppingBag, ShoppingCart, Star, X } from "lucide-react";
import { useState } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { formatPrice, paymentMethods } from "./data";
import type { Product, ProductVariant } from "./types";

type ProductDialogProps = {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAdd: (product: Product, variant: ProductVariant, quantity: number) => void;
  onBuyNow: (product: Product, variant: ProductVariant, quantity: number) => void;
};

export function ProductDialog({ product, open, onClose, onAdd, onBuyNow }: ProductDialogProps) {
  const [variantId, setVariantId] = useState<string>(product?.variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const dialogRef = useDialog(open && Boolean(product), onClose);

  const variant = product?.variants.find((item) => item.id === variantId) ?? product?.variants[0];

  return (
    <dialog ref={dialogRef} className="ascent-dialog" aria-labelledby="ascent-product-title">
      {product && variant ? (
        <div className="ascent-dialog-card max-w-4xl" style={{ maxHeight: "92vh", overflowY: "auto" }}>
          <button type="button" className="ascent-icon-button absolute top-4 right-4 z-30" onClick={onClose} aria-label="Close product">
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative bg-[#0a1120] border-b md:border-b-0 md:border-r border-white/5 p-6 sm:p-8 flex flex-col justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {product.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] font-semibold text-gray-300">
                    <Shield className="w-3 h-3 text-primary-400" />
                    Instant Delivery
                  </span>
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  width={2000}
                  height={1116}
                  className="themed-art w-full rounded-xl border border-white/10 object-cover shadow-2xl"
                />
                <div className="mt-5 flex items-center justify-center gap-2">
                  <span className="h-1.5 w-6 rounded-full bg-primary-500" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-400 mb-2">
                {product.game}
              </p>
              <div className="flex items-start justify-between gap-4">
                <h2 id="ascent-product-title" className="text-3xl sm:text-4xl font-bold text-white">
                  {product.name}
                </h2>
                <span className="text-2xl font-semibold text-white whitespace-nowrap">
                  {formatPrice(variant.price)}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {product.status}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 px-2.5 py-1 text-[10px] font-semibold text-primary-300">
                  <Star className="w-3 h-3 fill-current" />
                  Excellent on Trustpilot
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-gray-400">{product.description}</p>

              <div className="mt-7 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
                  Select option
                </span>
                <div className="ascent-qty">
                  <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => setQuantity((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {product.variants.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`ascent-option${option.id === variant.id ? " is-selected" : ""}`}
                    onClick={() => setVariantId(option.id)}
                    aria-pressed={option.id === variant.id}
                  >
                    <span className="text-sm font-semibold">{option.label}</span>
                    <span className="price">{formatPrice(option.price)}</span>
                    {option.id === variant.id ? (
                      <Check className="absolute top-2.5 right-2.5 w-3.5 h-3.5" />
                    ) : null}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  className="hero-button-gradient hover:opacity-90 h-12 flex-1 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  onClick={() => onBuyNow(product, variant, quantity)}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Buy Now
                </button>
                <button
                  type="button"
                  className="bg-white/5 border border-white/10 hover:bg-white/10 h-12 flex-1 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  onClick={() => onAdd(product, variant, quantity)}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>

              <ul className="mt-6 space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-gray-400">
                    <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/5">
                <div className="flex flex-wrap items-center gap-2">
                  {paymentMethods.map((method) => (
                    <img
                      key={method.name}
                      src={method.image}
                      alt={method.name}
                      width={120}
                      height={80}
                      className="h-6 w-auto opacity-80"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
