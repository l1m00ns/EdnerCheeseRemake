"use client";

/* eslint-disable @next/next/no-img-element */

import { ArrowRight, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { formatPrice, products } from "./data";
import type { Product } from "./types";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
};

export function SearchDialog({ open, onClose, onOpenProduct }: SearchDialogProps) {
  const dialogRef = useDialog(open, onClose);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.game.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <dialog ref={dialogRef} className="ascent-dialog" aria-labelledby="ascent-search-title">
      <div className="ascent-dialog-card max-w-xl" style={{ maxHeight: "88vh" }}>
        <div className="flex items-center justify-between border-b border-white/5 p-5">
          <div>
            <h2 id="ascent-search-title" className="text-lg font-bold text-white">
              Search products
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">Find your next enhancement.</p>
          </div>
          <button type="button" className="ascent-icon-button" onClick={onClose} aria-label="Close search">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              className="ascent-input"
              aria-label="Search products"
            />
          </div>

          <div className="mt-4 max-h-[52vh] overflow-y-auto pr-1">
            {results.length === 0 ? (
              <div className="py-12 text-center">
                <Search className="mx-auto mb-3 h-7 w-7 text-gray-600" />
                <p className="text-sm font-semibold text-white">No products found</p>
                <p className="mt-1 text-xs text-gray-500">Try another game or product name.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {results.map((product) => (
                  <button
                    type="button"
                    key={product.id}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left transition-colors hover:border-primary-500/30 hover:bg-white/[0.04]"
                    onClick={() => {
                      onClose();
                      onOpenProduct(product);
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      width={2000}
                      height={1116}
                      className="themed-art h-12 w-16 shrink-0 rounded-lg border border-white/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-white">{product.name}</span>
                        <span className="shrink-0 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                          {product.status}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-gray-500">{product.game}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-sm font-bold text-primary-400">{formatPrice(product.price)}</span>
                      <ArrowRight className="h-4 w-4 text-gray-600" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
            <span className="flex items-center gap-1.5 text-[11px] text-gray-600">
              <ShoppingBag className="w-3.5 h-3.5" />
              Instant delivery on all products
            </span>
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-gray-500">ESC</kbd>
          </div>
        </div>
      </div>
    </dialog>
  );
}
