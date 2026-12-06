"use client";

import { useId } from "react";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg" | "header";
  className?: string;
};

const MARK_SIZES = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-11 w-11",
  header: "h-9 w-9",
};

const WORD_SIZES = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
  header: "text-2xl",
};

export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const gradientId = `ascent-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <span className={`ascent-brand ${className}`.trim()}>
      <svg
        className={`ascent-brand-mark ${MARK_SIZES[size]}`}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="5" y1="37" x2="35" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--accent-600)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent-400)" }} />
          </linearGradient>
        </defs>
        <path
          d="M20 2.4 38.2 37.6h-8.3L20 17.2 10.1 37.6H1.8L20 2.4Z"
          fill={`url(#${gradientId})`}
        />
        <path d="M12.4 26.3h15.2v4.1H12.4z" fill="var(--accent-100)" opacity="0.92" />
      </svg>
      <span className={`ascent-brand-word ${WORD_SIZES[size]}`}>
        ASCENT<span className="ascent-brand-tld">.WTF</span>
      </span>
    </span>
  );
}
