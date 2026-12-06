export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  intro: string;
  sections: LegalSection[];
};

export const LEGAL_DOCS: Record<"terms" | "privacy" | "refunds", LegalDoc> = {
  terms: {
    slug: "terms",
    title: "Terms of Service",
    intro:
      "These terms explain how the Ascent.wtf storefront and its digital products may be used. By purchasing or downloading a product, you agree to the rules below.",
    sections: [
      {
        title: "1. The service",
        paragraphs: [
          "Ascent.wtf sells digital software licences for supported PC games and Windows utilities. All products are delivered electronically. No physical goods are shipped.",
          "You must be at least 18 years old, or of legal age in your jurisdiction, to create an order. You are responsible for keeping your licence key and account credentials private.",
        ],
      },
      {
        title: "2. Licences and delivery",
        paragraphs: [
          "Every purchase grants a personal, non-transferable licence for the duration shown on the product page. Licences may not be resold, shared or used to provide a paid service to others.",
          "Licence keys are normally delivered within minutes of a confirmed payment. If your key has not arrived, contact support on Discord with your order reference before opening a dispute.",
        ],
      },
      {
        title: "3. Acceptable use",
        paragraphs: [
          "You agree to use Ascent products only in the way described in their documentation and in accordance with the rules of the games you play.",
        ],
        bullets: [
          "Do not reverse engineer, resell or redistribute any loader, driver or licence key.",
          "Do not attempt to bypass the licence system or share access across multiple machines.",
          "Do not use the products to harass other players or to break applicable law.",
        ],
      },
      {
        title: "4. Payments and chargebacks",
        paragraphs: [
          "Payments are handled by third-party processors. Prices are shown in US dollars and may change without notice; the price at checkout is the price that applies to your order.",
          "Opening a chargeback instead of contacting support may result in immediate suspension of your licence while the payment is investigated.",
        ],
      },
      {
        title: "5. Availability and updates",
        paragraphs: [
          "Game updates can temporarily interrupt a product. The live status pages show current build health and planned maintenance. We aim to restore affected products quickly, but we cannot guarantee uninterrupted availability.",
        ],
      },
      {
        title: "6. Liability",
        paragraphs: [
          "Products are provided as-is. To the maximum extent permitted by law, Ascent.wtf is not liable for indirect or consequential loss, including account restrictions resulting from use of the software. Nothing in these terms limits rights that cannot be excluded by law.",
        ],
      },
      {
        title: "7. Contact",
        paragraphs: [
          "Questions about these terms can be sent to the team through the Ascent Discord. This document is a storefront template and is not legal advice.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    intro:
      "We keep data collection small and practical: what is needed to deliver a licence, run the store and support you after purchase.",
    sections: [
      {
        title: "1. What we collect",
        bullets: [
          "Account details you provide, such as your email address and Discord username.",
          "Order information: the product, licence duration, amount paid and order reference.",
          "Technical data needed to deliver and secure a download, such as your IP address and a hardware identifier used for licence binding.",
          "Messages you send to support so we can resolve your issue.",
        ],
      },
      {
        title: "2. How we use it",
        paragraphs: [
          "We use your data to process orders, deliver licences, prevent fraud and provide support. We may email you about a product you own, a security issue or a material change to these policies.",
          "We do not sell personal data. We do not use your data for unrelated advertising.",
        ],
      },
      {
        title: "3. Cookies",
        paragraphs: [
          "The storefront uses a small amount of local storage to remember your cart, your colour theme and whether you dismissed the cookie notice. Payment providers may set their own cookies during checkout.",
          "You can clear these values at any time from your browser settings. Clearing them resets your cart and theme preference.",
        ],
      },
      {
        title: "4. Sharing",
        paragraphs: [
          "Payment processors receive the information needed to take payment. Licensing infrastructure receives the minimum data needed to activate and validate a key. We may disclose information where required by law.",
        ],
      },
      {
        title: "5. Retention and your choices",
        paragraphs: [
          "Order records are kept for as long as needed for accounting, warranty and fraud prevention. You can ask us to correct or delete account data that we are not required to keep.",
        ],
      },
      {
        title: "6. Contact",
        paragraphs: [
          "Privacy requests can be sent through the Ascent Discord. This document is a storefront template and is not legal advice.",
        ],
      },
    ],
  },
  refunds: {
    slug: "refunds",
    title: "Refund Policy",
    intro:
      "Digital licences are delivered instantly, so we review refunds case by case. Our goal is to fix the problem first, then make the outcome fair.",
    sections: [
      {
        title: "1. Before you buy",
        paragraphs: [
          "Check the live status page and the product page before ordering. Confirm that your Windows version, game and hardware are supported. If you are unsure, ask in Discord first — we would rather answer a question than process a refund.",
        ],
      },
      {
        title: "2. When a refund may be approved",
        bullets: [
          "The licence cannot be activated and our team cannot resolve it.",
          "The product has been unavailable for an extended period with no working alternative offered.",
          "You were charged twice for the same order.",
        ],
      },
      {
        title: "3. When a refund is not available",
        bullets: [
          "The licence has already been used on a machine and the software works as described.",
          "The issue is caused by an unsupported OS, antivirus configuration or missing prerequisites that support has offered to help with.",
          "A game update temporarily pauses a product while a new build is verified — status pages show these windows in advance.",
        ],
      },
      {
        title: "4. How to request a refund",
        paragraphs: [
          "Open a ticket in the Ascent Discord within 72 hours of purchase. Include your order reference, a description of the problem and any screenshots or logs. Most requests receive a first response within a few hours.",
        ],
      },
      {
        title: "5. Chargebacks",
        paragraphs: [
          "Please contact support before asking your bank to reverse a payment. A chargeback freezes the licence while the case is open and can delay a resolution that we could have reached directly.",
        ],
      },
      {
        title: "6. Contact",
        paragraphs: [
          "Refund questions can be sent through the Ascent Discord. This document is a storefront template and is not legal advice.",
        ],
      },
    ],
  },
};

export type LegalSlug = keyof typeof LEGAL_DOCS;

export function isLegalSlug(value: string): value is LegalSlug {
  return Object.prototype.hasOwnProperty.call(LEGAL_DOCS, value);
}
