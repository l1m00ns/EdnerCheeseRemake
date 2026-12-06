"use client";

/* eslint-disable @next/next/no-img-element */

import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { formatPrice, paymentMethods } from "./data";
import type { CartItem } from "./types";

type CartDialogProps = {
  open: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
};

export function CartDialog({ open, items, total, onClose, onQuantity, onRemove }: CartDialogProps) {
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const handleClose = () => {
    setCheckoutMessage(false);
    onClose();
  };
  const dialogRef = useDialog(open, handleClose);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const goShopping = () => {
    onClose();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <dialog ref={dialogRef} className="ascent-dialog ascent-dialog--right" aria-labelledby="ascent-cart-title">
      <div className="ascent-dialog-card max-w-md flex flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-white/5 p-5">
          <div>
            <h2 id="ascent-cart-title" className="text-xl font-bold text-white flex items-center gap-2">
              Your Cart
              <span className="rounded-full bg-primary-500/15 border border-primary-500/20 px-2 py-0.5 text-[11px] font-semibold text-primary-400">
                {count}
              </span>
            </h2>
            <p className="mt-1 text-xs text-gray-500">Instant delivery on every license.</p>
          </div>
          <button type="button" className="ascent-icon-button" onClick={onClose} aria-label="Close cart">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400">
                <ShoppingCart className="w-7 h-7" />
              </span>
              <h3 className="text-lg font-bold text-white">Your cart is empty</h3>
              <p className="mt-2 max-w-[240px] text-sm text-gray-500">
                Add a license to get instant access to your enhancement.
              </p>
              <button
                type="button"
                onClick={goShopping}
                className="hero-button-gradient mt-6 inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-semibold text-white"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.key} className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    width={2000}
                    height={1116}
                    className="themed-art h-16 w-24 shrink-0 rounded-lg border border-white/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white">{item.product.name}</h3>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {item.variant.label} · {formatPrice(item.variant.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="text-gray-500 hover:text-red-400 transition-colors"
                        onClick={() => onRemove(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="ascent-qty">
                        <button
                          type="button"
                          onClick={() => onQuantity(item.key, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <strong className="text-sm font-semibold text-white">{formatPrice(item.lineTotal)}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-white/5 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-400">Subtotal</span>
              <strong className="text-xl font-bold text-white">{formatPrice(total)}</strong>
            </div>
            <button
              type="button"
              className="hero-button-gradient flex h-11 w-full items-center justify-center rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.99]"
              onClick={() => setCheckoutMessage(true)}
            >
              Secure Checkout
            </button>
            {checkoutMessage ? (
              <p className="mt-3 rounded-lg border border-primary-500/20 bg-primary-500/10 px-3 py-2 text-center text-[11px] leading-relaxed text-primary-300">
                This is a design clone — checkout is not connected to a payment provider.
              </p>
            ) : null}
            <p className="mt-3 text-center text-[10px] leading-relaxed text-gray-600">
              Encrypted payment · Instant license delivery · 24/7 support
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {paymentMethods.map((method) => (
                <img
                  key={method.name}
                  src={method.image}
                  alt={method.name}
                  width={120}
                  height={80}
                  className="h-5 w-auto opacity-70"
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
