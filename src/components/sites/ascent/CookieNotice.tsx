"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COOKIE_KEY = "ascent-cookie-dismissed";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem(COOKIE_KEY) === "1") return;
    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <aside className="ascent-cookie" aria-label="Cookie notice" role="dialog">
      <h2>We use cookies</h2>
      <p>
        This site uses cookies to provide you with the best experience.{" "}
        <Link href="/legal/privacy">Learn more</Link>
      </p>
      <button
        type="button"
        onClick={() => {
          window.localStorage.setItem(COOKIE_KEY, "1");
          setVisible(false);
        }}
      >
        Dismiss
      </button>
    </aside>
  );
}
