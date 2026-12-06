"use client";

import {
  Activity,
  CircleHelp,
  House,
  Menu,
  Package,
  Search,
  ShieldQuestion,
  ShoppingCart,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { DiscordIcon } from "@/components/brand/DiscordIcon";
import { DISCORD } from "./data";

type HeaderProps = {
  cartCount?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
};

const NAV_ITEMS = [
  { href: "/", label: "Store", icon: House },
  { href: "/#products", label: "Products", icon: Package },
  { href: "/status", label: "Status", icon: Activity },
  { href: "/support", label: "Support", icon: CircleHelp },
  { href: "/#faq", label: "FAQ", icon: ShieldQuestion },
] as const;

export function Header({ cartCount = 0, onOpenCart, onOpenSearch }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1120) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return false;
    return pathname.startsWith(href);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header-inner">
        <Link className="site-brand" href="/" aria-label="Ascent.wtf — home" onClick={closeMenu}>
          <BrandLogo size="header" />
        </Link>

        <nav className="site-nav site-nav--main" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                data-active={active ? "true" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header-actions">
          {onOpenSearch ? (
            <button
              type="button"
              className="site-icon-button"
              aria-label="Search products"
              aria-haspopup="dialog"
              onClick={onOpenSearch}
            >
              <Search className="h-4 w-4" />
            </button>
          ) : (
            <Link className="site-icon-button" href="/#products" aria-label="Search products">
              <Search className="h-4 w-4" />
            </Link>
          )}

          {onOpenCart ? (
            <button
              type="button"
              className="site-icon-button site-cart-button"
              aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              aria-haspopup="dialog"
              onClick={onOpenCart}
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 ? <span className="site-cart-badge">{cartCount}</span> : null}
            </button>
          ) : (
            <Link
              className="site-icon-button site-cart-button"
              href="/#products"
              aria-label="Shop products"
            >
              <ShoppingCart className="h-4 w-4" />
            </Link>
          )}

          <a
            className="site-discord"
            href={DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join the Ascent Discord"
          >
            <DiscordIcon className="h-4 w-4" />
            <span>Discord</span>
          </a>

          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <>
          <button
            type="button"
            className="site-mobile-backdrop"
            aria-label="Close navigation"
            onClick={closeMenu}
          />
          <nav id="site-mobile-menu" className="site-mobile-menu" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  data-active={isActive(item.href) ? "true" : undefined}
                  onClick={closeMenu}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <a href={DISCORD} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <DiscordIcon className="h-4 w-4" />
              Discord
              <span className="site-mobile-handle">ascentud</span>
            </a>
          </nav>
        </>
      ) : null}
    </header>
  );
}
