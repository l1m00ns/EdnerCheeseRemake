import type { Metadata, Viewport } from "next";
import { DEFAULT_THEME, getThemeBootstrapScript } from "@/lib/theme";
import "./ascent.css";
import "./ascent-overrides.css";
import "./ascent-theme.css";
import "./site.css";

const SITE_URL = "https://ascent.wtf";
const DESCRIPTION =
  "Ascent delivers premium undetected game enhancements for Fortnite, Rainbow Six Siege, Roblox and more. Instant delivery, live service status and 24/7 support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Premium Undetected Game Cheats & HWID Spoofers | Ascent",
  description: DESCRIPTION,
  applicationName: "Ascent.wtf",
  keywords: [
    "Ascent",
    "Ascent.wtf",
    "game cheats",
    "undetected cheats",
    "HWID spoofer",
    "Fortnite cheats",
    "Rainbow Six Siege cheats",
    "Roblox cheats",
    "service status",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/sites/ascent/favicon.svg", type: "image/svg+xml" },
      { url: "/sites/ascent/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/sites/ascent/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/sites/ascent/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Ascent.wtf",
    title: "Premium Undetected Game Cheats & HWID Spoofers | Ascent",
    description: DESCRIPTION,
    url: "/",
    images: [
      {
        url: "/sites/ascent/hero.webp",
        width: 1536,
        height: 1024,
        alt: "Ascent — premium gaming enhancements",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Undetected Game Cheats & HWID Spoofers | Ascent",
    description: DESCRIPTION,
    images: ["/sites/ascent/hero.webp"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": `${SITE_URL}/#organization`,
    name: "Ascent",
    url: SITE_URL,
    logo: `${SITE_URL}/sites/ascent/apple-touch-icon.png`,
    description: DESCRIPTION,
    sameAs: [
      "https://discord.gg/ascentud",
      "https://www.tiktok.com/@ascentwtf",
      "https://www.youtube.com/@ascentwtf",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Ascent.wtf",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export const viewport: Viewport = {
  themeColor: "#05050c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: getThemeBootstrapScript() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
