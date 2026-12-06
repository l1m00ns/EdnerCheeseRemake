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
  header: "h-10 w-10",
};

const WORD_SIZES = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
  header: "text-2xl",
};

export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const metalId = `ascent-metal-${uid}`;
  const shineId = `ascent-shine-${uid}`;

  return (
    <span className={`ascent-brand ${className}`.trim()}>
      <svg
        className={`ascent-brand-mark ${MARK_SIZES[size]}`}
        viewBox="0 0 40 40"
        fill="none"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={metalId} x1="4" y1="37" x2="36" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#6b677a" />
            <stop offset="0.26" stopColor="#aaa5b7" />
            <stop offset="0.5" stopColor="#f4f2f8" />
            <stop offset="0.7" stopColor="#c4bfd0" />
            <stop offset="1" stopColor="#807b8e" />
          </linearGradient>
          <linearGradient id={shineId} x1="20" y1="2" x2="20" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M20 2.35 38.3 37.65h-8.2L20 17.5 10.2 37.65H1.7L20 2.35Z"
          fill={`url(#${metalId})`}
        />
        <path
          d="M20 2.35 27.6 16.8 20 15.6 12.5 16.8 20 2.35Z"
          fill={`url(#${shineId})`}
        />
        <path
          d="M10.2 37.65 20 17.5v5.2L13.2 37.65h-3Z"
          fill="#ffffff"
          opacity="0.12"
        />
        <rect x="12.15" y="26.35" width="15.7" height="3.6" rx="1.05" fill="#fbfaff" />
        <rect x="12.15" y="26.35" width="15.7" height="1" rx="0.5" fill="#ffffff" opacity="0.95" />
        <rect x="12.15" y="29.2" width="15.7" height="0.75" rx="0.375" fill="#5d596b" opacity="0.42" />
        <path
          d="M20 2.35 38.3 37.65h-8.2L20 17.5 10.2 37.65H1.7L20 2.35Z"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`ascent-brand-word ${WORD_SIZES[size]}`}>
        ASCENT<span className="ascent-brand-tld">.WTF</span>
      </span>
    </span>
  );
}
