import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { DiscordIcon } from "@/components/brand/DiscordIcon";
import { Header } from "@/components/sites/ascent/Header";
import { DISCORD } from "@/components/sites/ascent/data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link href="/" aria-label="Ascent.wtf — home">
            <BrandLogo size="md" />
          </Link>
          <p>
            Premium game enhancements, built by players. Live service status, instant delivery and
            real support around the clock.
          </p>
        </div>

        <div className="site-footer-links">
          <div>
            <span>Store</span>
            <Link href="/">Home</Link>
            <Link href="/#products">Products</Link>
            <Link href="/support">Support</Link>
          </div>
          <div>
            <span>Status</span>
            <Link href="/status">Service status</Link>
            <Link href="/status#incidents">Incidents</Link>
            <Link href="/status#maintenance">Maintenance</Link>
          </div>
          <div>
            <span>Legal</span>
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/refunds">Refunds</Link>
          </div>
        </div>
      </div>

      <div className="site-footer-base">
        <span>© 2026 Ascent.wtf — all rights reserved.</span>
        <Link className="site-footer-status" href="/status">
          <span className="site-footer-status-dot" />
          All systems operational
        </Link>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <div className="site-ambient" aria-hidden="true">
        <span className="site-ambient-a" />
        <span className="site-ambient-b" />
      </div>
      <Header />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function StatusCta() {
  return (
    <section className="status-cta">
      <div>
        <span className="status-kicker">Stay in the loop</span>
        <h2>Incident updates, straight from the team.</h2>
        <p>
          Join Discord for live announcements, patch notes and support from real humans. Our handle
          is <strong>ascentud</strong>.
        </p>
      </div>
      <a className="status-cta-button" href={DISCORD} target="_blank" rel="noopener noreferrer">
        <DiscordIcon className="h-4 w-4" />
        Join Discord
        <ArrowRight className="h-4 w-4" />
      </a>
    </section>
  );
}
