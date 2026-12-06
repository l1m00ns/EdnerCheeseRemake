"use client";

/* eslint-disable @next/next/no-img-element */

import {
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  DollarSign,
  ExternalLink,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trophy,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  ACCOUNTS_URL,
  AFFILIATE_DISCORD,
  DISCORD,
  TIKTOK_URL,
  YOUTUBE_URL,
  categories,
  faqs,
  footerProductLinks,
  formatPrice,
  paymentMethods,
  products,
  reviews,
} from "./data";
import type { Category, Product, Review } from "./types";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 2.08 2.08 0 0 0-.65 1.335 22.58 22.58 0 0 0-6.68 0 2.08 2.08 0 0 0-.665-1.335.074.074 0 0 0-.08-.037 19.791 19.791 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.076.076 0 0 0-.04.106c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.085 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.085 2.157 2.418 0 1.334-.956 2.419-2.157 2.419z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.42.4.61.24 1.04.52 1.5.98.46.46.74.89.98 1.5.16.46.35 1.25.4 2.42.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.4 2.42a4.1 4.1 0 0 1-.98 1.5c-.46.46-.89.74-1.5.98-.46.16-1.25.35-2.42.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.42-.4a4.1 4.1 0 0 1-1.5-.98 4.1 4.1 0 0 1-.98-1.5c-.16-.46-.35-1.25-.4-2.42C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.96.4-2.42.24-.61.52-1.04.98-1.5.46-.46.89-.74 1.5-.98.46-.16 1.25-.35 2.42-.4C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 8.21a3.23 3.23 0 1 0 0-6.46 3.23 3.23 0 0 0 0 6.46Zm6.34-8.41a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0Z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-2">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`w-3 h-3 ${index < count ? "text-primary-400 fill-primary-400" : "text-gray-600"}`}
        />
      ))}
    </div>
  );
}

function ProductCard({
  product,
  index,
  onOpen,
}: {
  product: Product;
  index: number;
  onOpen: (product: Product) => void;
}) {
  const isOnline = product.status === "Online";
  return (
    <div className="ascent-reveal relative z-10" style={{ transitionDelay: `${index * 90}ms` }}>
      <div className="relative transition-transform duration-300 hover:scale-[1.02]">
        <div className="group relative bg-[#0a0f1c] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 h-full flex flex-col hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10">
          <button
            type="button"
            className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            onClick={() => onOpen(product)}
            aria-label={`View ${product.name}`}
          />
          <div className="aspect-[332/186] relative overflow-hidden bg-background">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 to-transparent opacity-60" />
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-500/20 blur-[60px] rounded-full" />
            <img
              alt={product.name}
              className="themed-art w-full h-full object-cover relative z-10 transform group-hover:scale-105 transition-transform duration-500"
              src={product.image}
              width={2000}
              height={1116}
            />
            <div className="absolute top-4 left-4 z-20 flex gap-2">
              <div className="bg-primary-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg shadow-primary-500/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {product.badge}
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500 tracking-wider uppercase">
                  Undetected
                </span>
              </div>
            </div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors leading-tight">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-gray-500">
                {product.game}
                {isOnline ? " · Online" : ""}
              </p>
            </div>
            <div className="mt-auto flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs text-gray-500 font-medium">Starting at</span>
                <div className="bg-primary-500/10 border border-primary-500/20 px-3 py-1.5 rounded-lg text-sm font-bold text-primary-500">
                  {formatPrice(product.price)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpen(product)}
                className="relative z-30 hero-button-gradient hover:opacity-90 hover:shadow-xl py-2 text-sm bg-primary-500 hover:bg-primary-600 text-white font-semibold px-4 h-10 rounded-lg shadow-lg shadow-primary-500/20 flex items-center gap-2 transition-all duration-300 group-hover:scale-105"
              >
                <ShoppingBag className="w-4 h-4" />
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TrendingProducts({
  onOpen,
  activeCategory,
  onClearCategory,
}: {
  onOpen: (product: Product) => void;
  activeCategory: string | null;
  onClearCategory: () => void;
}) {
  const active = categories.find((category) => category.id === activeCategory) ?? null;
  const visible = active ? products.filter((product) => product.gameId === active.id) : products;

  return (
    <section id="products" className="relative w-full py-16 sm:py-24 bg-background">
      <div className="absolute inset-0 grid-pattern-dense opacity-30" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center gap-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-3 py-1 text-xs font-medium text-primary-400">
            <Trophy className="w-3.5 h-3.5" />
            <span>{active ? "Game filter" : "Best Sellers"}</span>
          </div>
          <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-semibold">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              {active ? `${active.name} products` : "Trending Products"}
            </span>
          </h2>
          <p className="max-w-2xl text-center text-sm sm:text-base text-gray-400 leading-relaxed" aria-live="polite">
            {active
              ? `${visible.length} ${visible.length === 1 ? "product" : "products"} available for ${active.name}.`
              : "Our best-selling tools trusted by thousands"}
          </p>
          {active ? (
            <button type="button" className="product-filter-chip" onClick={onClearCategory}>
              <X className="h-3.5 w-3.5" />
              All games
            </button>
          ) : null}
        </div>
        <div className={`product-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto${active ? " is-filtered" : ""}`}>
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} onOpen={onOpen} />
          ))}
        </div>
        {visible.length === 0 ? (
          <div className="product-empty">
            <Package className="h-6 w-6 text-primary-400" />
            <h3>No products for this game yet</h3>
            <p>We&apos;re preparing this title. Join Discord and we&apos;ll announce the launch.</p>
            <button type="button" className="product-filter-chip" onClick={onClearCategory}>
              Show all products
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  count,
  active,
  onSelect,
  index,
}: {
  category: Category;
  count: number;
  active: boolean;
  onSelect: (id: string) => void;
  index: number;
}) {
  return (
    <div className="ascent-reveal" style={{ transitionDelay: `${index * 70}ms` }}>
      <button
        type="button"
        className="category-card"
        data-category-id={category.id}
        data-active={active ? "true" : undefined}
        aria-pressed={active}
        aria-label={`Show ${category.name} products`}
        onClick={() => onSelect(category.id)}
      >
        <img
          alt={`${category.name} products`}
          className="category-card-image themed-art"
          src={category.image}
          width={560}
          height={560}
        />
        <span className="category-card-shade" aria-hidden="true" />
        <span className="category-card-copy">
          <span>{category.name}</span>
          <small>
            {count} {count === 1 ? "product" : "products"}
          </small>
        </span>
        <span className="category-card-action" aria-hidden="true">
          {active ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </span>
      </button>
    </div>
  );
}

export function BrowseCategories({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: string | null;
  onSelectCategory: (id: string | null) => void;
}) {
  return (
    <section id="categories" className="relative py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              Browse by Category
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pick a game to see exactly which products support it.
          </p>
        </div>
        <div className="category-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-8 max-w-[100rem] mx-auto">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              count={products.filter((product) => product.gameId === category.id).length}
              active={category.id === activeCategory}
              onSelect={(id) => onSelectCategory(id)}
              index={index}
            />
          ))}
        </div>
        <div className="mt-12 text-center">
          <button type="button" onClick={() => onSelectCategory(null)} className="category-view-all">
            <span className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/10 to-primary-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative flex items-center gap-2 font-medium">
              {activeCategory ? "Show All Products" : "View All Products"}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function AccountsCta() {
  return (
    <section className="relative py-24 bg-background border-t border-white/5 overflow-hidden group">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 text-white">
          Looking for accounts?
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto font-semibold">
          Get cheap premium gaming accounts instantly.
        </p>
        <a href={ACCOUNTS_URL} target="_blank" rel="noopener noreferrer">
          <span className="hero-button-gradient hover:shadow-xl py-2 text-white hover:opacity-90 h-14 px-10 rounded-xl text-lg font-medium shadow-lg shadow-primary-500/20 transition-all hover:scale-105 inline-flex items-center justify-center gap-2">
            Visit Account Store
            <ExternalLink className="w-5 h-5" />
          </span>
        </a>
      </div>
    </section>
  );
}

export function WhySection({ onOpen }: { onOpen: (product: Product) => void }) {
  return (
    <section className="relative py-24 bg-background border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-primary-500/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-primary-500/5 blur-[100px] rounded-full" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              Why Choose Ascent?
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover premium digital solutions. Unlock powerful tools and resources with total
            security and reliability.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="relative bg-[#0a0f1c] border border-white/5 rounded-3xl p-8 overflow-hidden flex flex-col justify-end min-h-[320px] group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-transparent opacity-50" />
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-500/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute top-0 right-0 w-full h-full opacity-40 group-hover:opacity-60 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0a0f1c]/50 to-[#0a0f1c] z-10" />
              <img
                alt="FN Private"
                className="themed-art absolute right-0 top-0 w-3/4 h-full object-cover object-center"
                src={products[0].image}
                style={{ maskImage: "linear-gradient(to left, black 0%, transparent 100%)" }}
              />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-900 text-primary-400 text-xs font-medium w-fit border border-primary-500/30">
                <Star className="w-3 h-3 fill-current" />
                Best Seller
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">FN Private</h3>
                <p className="text-gray-400 max-w-md text-sm leading-relaxed line-clamp-2 mb-6">
                  Undetected Fortnite Private Cheats 2026 – Aimbot, Wallhack &amp; ESP by Ascent.
                  Smooth aimbot, powerful ESP and complete stream-proof protection, updated
                  continuously against Ricochet.
                </p>
              </div>
              <button
                type="button"
                className="hero-button-gradient hover:opacity-90 shadow-lg hover:shadow-xl bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 h-auto rounded-lg text-sm font-medium mt-2 inline-flex items-center justify-center gap-2"
                onClick={() => onOpen(products[0])}
              >
                View Product
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#0a0f1c] border border-white/5 rounded-3xl relative overflow-hidden group flex flex-col hover:border-primary-500/30 transition-colors min-h-[240px]">
                <div className="flex-1 relative flex items-center justify-center py-6">
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="absolute w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.06)_0%,transparent_60%)] animate-pulse-scale" />
                    <div className="w-[350px] h-[350px] border border-white/[0.02] rounded-full absolute animate-pulse-scale" />
                    <div className="w-[300px] h-[300px] border border-white/[0.02] rounded-full absolute animate-pulse-scale" />
                    <div className="w-[250px] h-[250px] border border-white/[0.03] rounded-full absolute animate-pulse-scale" />
                    <div className="w-[200px] h-[200px] border border-white/[0.04] rounded-full absolute animate-pulse-scale" />
                    <div className="w-[150px] h-[150px] border border-white/[0.05] rounded-full absolute animate-pulse-scale" />
                    <div className="w-[100px] h-[100px] border border-white/[0.08] rounded-full absolute animate-pulse-scale" />
                  </div>
                  <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-b from-primary-500 to-primary-600 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.4)] animate-pulse-scale">
                    <ShieldCheck className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="relative z-10 flex flex-col items-center text-center pb-6 px-6">
                  <h3 className="text-xl font-bold text-white mb-2">Trusted Service</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[220px]">
                    Thousands of satisfied customers rely on our premium digital solutions.
                  </p>
                </div>
              </div>

              <div className="col-span-1 md:col-span-1 rounded-3xl bg-[#0a0f1c] border border-white/5 shadow-theme relative overflow-hidden flex flex-col hover:border-primary-500/30 transition-all duration-300 min-h-[240px]">
                <div className="relative z-20 p-5 bg-[#0e1221] border-b border-white/5">
                  <h3 className="text-xl font-bold text-white mb-1">Instant Delivery</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium antialiased">
                    Receive your license keys instantly via our 24/7 automated delivery system.
                  </p>
                </div>
                <div className="flex-1 relative flex items-center justify-between p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-gray-500">
                    <Wallet className="w-4 h-4" />
                  </div>
                  <div className="flex-1 h-[2px] bg-white/5 mx-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500 to-transparent w-full opacity-70" />
                  </div>
                  <div className="relative z-10 w-8 h-8 rounded-full bg-[#1A1A1A] border border-primary-500/50 flex items-center justify-center text-primary-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <div className="flex-1 h-[2px] bg-white/5 mx-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500 to-transparent w-full opacity-70" />
                  </div>
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#1A1A1A] border border-emerald-400/30 flex items-center justify-center text-emerald-400/80">
                    <Check className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#0a0f1c] border border-white/5 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden flex-1 min-h-[240px] hover:border-primary-500/30 transition-colors">
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-2">Secure Payments</h3>
                <p className="text-gray-400 text-sm mb-8 max-w-md">
                  We support a wide range of payment methods including Crypto, Cards, and more.
                </p>
                <div className="flex flex-wrap gap-3">
                  {paymentMethods.map((method) => (
                    <div className="h-10 w-14 rounded hover:scale-105 transition-transform" key={method.name}>
                      <img alt={method.name} className="w-full h-full object-contain" src={method.image} width={120} height={80} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 pointer-events-none">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500/10 blur-[80px] rounded-full" />
                  <CreditCard className="w-64 h-64 text-white/[0.03] -rotate-12" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AffiliateSection() {
  return (
    <section className="relative py-24 bg-background border-t border-white/5">
      <div className="absolute inset-0 grid-pattern-dense opacity-30" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-wrap items-center gap-12 max-w-6xl mx-auto">
          <div className="ascent-reveal flex-1 min-w-[300px]">
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-3 py-1 text-xs font-medium text-primary-400 mb-6">
              <Wallet className="w-3.5 h-3.5" />
              <span>Earn Money</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                Join Our Affiliate Programme
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Earn commission by referring customers to Ascent. Share your unique link and get
              rewarded for every successful purchase made through your referral.
            </p>
            <a href={AFFILIATE_DISCORD} target="_blank" rel="noopener noreferrer">
              <span className="hero-button-gradient shadow-lg hover:shadow-xl py-2 text-white hover:opacity-90 h-12 px-8 rounded-lg flex items-center justify-center gap-2 text-base font-semibold w-fit transition-all">
                <span>Become an Affiliate</span>
                <ArrowRight className="w-5 h-5" />
              </span>
            </a>
          </div>
          <div className="ascent-reveal flex-1 min-w-[300px]">
            <a href={AFFILIATE_DISCORD} target="_blank" rel="noopener noreferrer" className="block">
              <div className="ascent-affiliate-visual">
                <span className="ascent-affiliate-orbit" aria-hidden="true" />
                <div className="ascent-affiliate-body">
                  <span className="ascent-affiliate-kicker">
                    <Sparkles className="w-3 h-3" />
                    Ascent media program
                  </span>
                  <p className="ascent-affiliate-title">
                    Create.
                    <br />
                    Post.
                    <br />
                    <em>Get paid.</em>
                  </p>
                  <div className="ascent-affiliate-metrics">
                    <div className="ascent-affiliate-metric">
                      <strong>30%</strong>
                      <span>recurring</span>
                    </div>
                    <div className="ascent-affiliate-metric">
                      <strong>7 days</strong>
                      <span>first payout</span>
                    </div>
                    <div className="ascent-affiliate-metric">
                      <strong>24/7</strong>
                      <span>creator support</span>
                    </div>
                  </div>
                </div>
                <div className="ascent-affiliate-platforms">
                  <div className="ascent-affiliate-platform-set">
                    <span className="ascent-affiliate-platform">
                      <InstagramIcon className="w-4 h-4" />
                    </span>
                    <span className="ascent-affiliate-platform">
                      <YouTubeIcon className="w-4 h-4" />
                    </span>
                    <span className="ascent-affiliate-platform">
                      <DollarSign className="w-4 h-4" />
                    </span>
                  </div>
                  <span className="ascent-affiliate-note">
                    <strong>2.4k</strong> creators earning
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="w-80 bg-white/[0.02] border border-white/10 rounded-xl p-5 flex-shrink-0 hover:border-primary-500/30 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-400 font-medium text-sm">
            {review.initial}
          </div>
          <span className="text-white font-medium text-sm">{review.name}</span>
        </div>
        <span className="text-xs text-gray-500">{review.time}</span>
      </div>
      <Stars count={review.stars} />
      <p className="text-gray-400 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
    </div>
  );
}

export function ReviewsAndFaq() {
  const [open, setOpen] = useState<number | null>(null);
  const rows = [reviews.slice(0, 4), reviews.slice(4, 8), reviews.slice(8, 12)];
  return (
    <section id="reviews" className="relative py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="mb-24 overflow-hidden relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                What Our Users Say
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Join thousands of satisfied customers
            </p>
          </div>
          <div className="flex flex-col gap-6 relative">
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            {rows.map((row, rowIndex) => (
              <div className="ascent-marquee-row" key={`row-${rowIndex}`}>
                <div className={`ascent-marquee-track${rowIndex === 1 ? " ascent-marquee-track--reverse" : ""}`}>
                  {[...row, ...row, ...row, ...row].map((review, index) => (
                    <ReviewCard key={`${review.name}-${index}`} review={review} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="faq">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                FAQ
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Common questions about our service</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={faq.question}
                  className="group bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-primary-500/30 transition-all duration-300"
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between p-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <h3 className="text-lg font-medium text-white flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                      {faq.question}
                    </h3>
                    <ChevronDown className={`w-5 h-5 text-gray-400 ascent-faq-chevron${isOpen ? " is-open" : ""}`} />
                  </button>
                  <div id={`faq-panel-${index}`} className={`ascent-faq-panel${isOpen ? " is-open" : ""}`}>
                    <div>
                      <p className="px-6 pb-6 pl-[2.5rem] text-sm leading-relaxed text-gray-400">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/support">
              <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold hero-button-gradient hover:opacity-90 shadow-lg hover:shadow-xl text-sm group relative px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-500/50 text-white rounded-full transition-all duration-300 overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/10 to-primary-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center gap-2 font-medium">
                  View All FAQs
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-background border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 grid-pattern-dense opacity-[0.03]" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-64 w-64 animate-pulse rounded-full bg-gradient-to-br from-primary-500/10 via-transparent to-primary-700/10 blur-[100px] duration-5000" />
      <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5 space-y-6">
            <Link className="block w-fit" href="/" aria-label="Ascent.wtf — home">
              <BrandLogo size="lg" />
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-md">
              At Ascent.wtf, we develop and license premium, proprietary game enhancement software
              to a global community of 20,000+ customers. Every product is independently tested,
              continuously updated, and backed by 24/7 support to deliver consistent, undetected
              performance.
            </p>
            <a
              href={DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-[350px] max-w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#5865F2]/20 via-[#5865F2]/10 to-transparent border border-[#5865F2]/30 hover:border-[#5865F2]/70 hover:shadow-[0_0_30px_rgba(88,101,242,0.25)] transition-all duration-300"
              aria-label="Join our Discord"
            >
              <div className="p-3.5 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#5865F2] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform shadow-lg shadow-[#5865F2]/30">
                  <DiscordIcon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-sm truncate">ascentud</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[11px] text-gray-400 font-medium">1 098 online</span>
                  </div>
                </div>
                <div className="bg-[#5865F2] group-hover:bg-[#4752c4] text-white text-xs font-bold px-3.5 py-2 rounded-lg flex-shrink-0 transition-colors shadow-md">
                  Join
                </div>
              </div>
            </a>
            <div className="flex items-center gap-3 pt-2">
              <a href={DISCORD} target="_blank" rel="noopener noreferrer" aria-label="Discord" className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-[#5865F2]/10 hover:border-[#5865F2]/50 transition-all duration-300">
                <DiscordIcon className="w-5 h-5" />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-[#ff0050]/10 hover:border-[#ff0050]/50 transition-all duration-300">
                <TikTokIcon className="w-5 h-5" />
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-[#FF0000]/10 hover:border-[#FF0000]/50 transition-all duration-300">
                <YouTubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Products</h4>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
              {footerProductLinks.map((link) => {
                const item = (
                  <>
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-primary-400 transition-colors" />
                    {link.label}
                  </>
                );
                const className =
                  "text-sm text-gray-400 hover:text-primary-400 transition-colors duration-300 flex items-center gap-2 group";
                return (
                  <li key={link.label}>
                    {link.href.includes("?game=") ? (
                      <a className={className} href={link.href}>
                        {item}
                      </a>
                    ) : (
                      <Link className={className} href={link.href}>
                        {item}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400 justify-center md:justify-start">
            <Link className="hover:text-primary-400 transition-colors" href="/support">Support</Link>
            <a className="hover:text-primary-400 transition-colors" href="#faq">FAQ</a>
            <Link className="hover:text-primary-400 transition-colors" href="/legal/terms">Terms</Link>
            <Link className="hover:text-primary-400 transition-colors" href="/legal/privacy">Privacy</Link>
            <Link className="hover:text-primary-400 transition-colors" href="/legal/refunds">Refunds</Link>
          </div>
          <div className="flex flex-wrap gap-3 items-center justify-center md:justify-end">
            {paymentMethods.map((method) => (
              <img key={method.name} alt={method.name} className="h-6 w-auto" src={method.image} width={120} height={80} />
            ))}
          </div>
        </div>
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <Link className="flex items-center gap-2 transition-colors hover:text-white" href="/status">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </div>
            <span className="font-medium text-gray-400">All Systems Operational</span>
          </Link>
          <p>All Rights Reserved © 2026 Ascent.wtf</p>
        </div>
        <div className="mt-8 pt-6 border-t border-white/5 text-[11px] text-zinc-600 leading-relaxed text-center max-w-5xl mx-auto">
          Copyright © by Ascent.wtf. Ascent.wtf is in no way affiliated nor endorsed with/by any game
          developer, publisher, or entity regardless if implied or expressed. All content on our
          website (including, but not limited to, trademarks, screenshots, and logos) is the property
          of their respective owners. By showing this content Ascent.wtf does not claim to be
          affiliated with or endorsed by these owners.
        </div>
      </div>
    </footer>
  );
}

export function TrustBar() {
  return (
    <div className="relative z-10 border-t border-white/5 bg-background py-3">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-wide text-gray-500">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-primary-400" />
          Encrypted checkout
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-primary-400" />
          Instant delivery
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5 text-primary-400" />
          24/7 support
        </span>
      </div>
    </div>
  );
}

