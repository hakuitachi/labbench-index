/**
 * Centralized monetization & Creem Live checkout configuration.
 * Store: LabFlow Studio (sto_4cVgE9kWObsYvPNVJAQV1P)
 */

export const CREEM_STORE_ID = "sto_4cVgE9kWObsYvPNVJAQV1P";

export const FEATURED_LISTING_PRODUCT_ID = "prod_6rheRmsCwjjRu9mHcJPCAy";
export const HOMEPAGE_SPONSOR_PRODUCT_ID = "prod_2iaIIBJlSaDmlCZ5OADUzf";

export const FEATURED_LISTING_URL: string =
  process.env.NEXT_PUBLIC_CREEM_FEATURED_LISTING_URL ||
  "https://www.creem.io/payment/prod_6rheRmsCwjjRu9mHcJPCAy";

export const HOMEPAGE_SPONSOR_URL: string =
  process.env.NEXT_PUBLIC_CREEM_HOMEPAGE_SPONSOR_URL ||
  "https://www.creem.io/payment/prod_2iaIIBJlSaDmlCZ5OADUzf";

export const SPONSORED_LINK_REL = "sponsored noopener noreferrer";

export const MONETIZATION_TIERS = {
  free: {
    id: "free-standard",
    name: "Standard Listing",
    priceLabel: "$0",
    cadence: "Free forever",
    badge: "Community Queue",
    description:
      "Submit any real STEM research, LaTeX, developer AI, or MCP tool for editorial verification and inclusion in the index.",
    features: [
      "Full specification profile (pricing, free tier, LaTeX/citation/MCP matrix)",
      "Included in multi-facet search, sitemap.xml, and llms.txt",
      "Editorial verification within 7–14 business days",
      "Independent 1–10 tested rubric score",
    ],
  },
  featured: {
    id: "featured-listing",
    productId: FEATURED_LISTING_PRODUCT_ID,
    name: "Featured Listing",
    price: 49,
    priceLabel: "$49",
    cadence: "One-time payment",
    badge: "Most Popular",
    checkoutUrl: FEATURED_LISTING_URL,
    isCheckoutLive: true,
    description:
      "Fast-track editorial testing plus permanent Featured badge and priority placement inside your primary category.",
    features: [
      "48-hour priority editorial verification & hands-on review",
      "Permanent Featured badge on directory cards & tool detail page",
      "Priority placement at the top of your primary category filter",
      "Explicit Sponsored disclosure (rel=\"sponsored noopener noreferrer\")",
      "Optional discount code or free-trial callout on your profile",
    ],
  },
  sponsor: {
    id: "homepage-sponsor",
    productId: HOMEPAGE_SPONSOR_PRODUCT_ID,
    name: "Homepage Sponsor",
    price: 99,
    priceLabel: "$99",
    cadence: "30-day spotlight",
    badge: "High Visibility",
    checkoutUrl: HOMEPAGE_SPONSOR_URL,
    isCheckoutLive: true,
    description:
      "Top-of-directory homepage spotlight card for 30 days, ideal for launching a new research tool, MCP server, or developer AI release.",
    features: [
      "30-day above-the-fold Homepage Sponsor card on labbench-index.vercel.app",
      "Includes permanent Featured Listing benefits after the 30-day spotlight",
      "Highlighted in the LabBench Index llms.txt & release changelog",
      "Clear Sponsored badge (rel=\"sponsored noopener noreferrer\"); editorial scores remain independent",
      "Fast 24-hour onboarding via Creem receipt",
    ],
  },
} as const;
