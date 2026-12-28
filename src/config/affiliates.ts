/**
 * Internal mapping of verified active AI SaaS affiliate programs
 * (official pages verified 2026-12-26).
 *
 * Rules:
 * - Prefer verified recurring programs with PayPal/Wise or major network payouts.
 * - Paperpal is an approved non-recurring exception: 30% per sale, 60-day cookie,
 *   PayPal and Payoneer. Paperpal affiliate links are used only on the dedicated
 *   Paperpal tool page; comparison and roundup pages use the official Paperpal URL.
 * - Strictly excludes discontinued programs (Cursor, Notion).
 * - Drop in approved referral URLs into `referralUrl` once partner applications are accepted.
 *   Until populated, outbound buttons route cleanly to the tool's official website.
 */

export interface AffiliateProgramMeta {
  toolSlug: string;
  programName: string;
  commissionSummary: string;
  recurringWindow: string;
  cookieWindow: string;
  payoutPlatform: string;
  payoutMethod: string;
  signupUrl: string;
  /** Populate with approved tracking URL once accepted. */
  referralUrl?: string;
}

export const VERIFIED_RECURRING_AFFILIATES: Record<string, AffiliateProgramMeta> = {
  make: {
    toolSlug: "make",
    programName: "Make Affiliate Program",
    commissionSummary: "35% recurring",
    recurringWindow: "12 months from user registration",
    cookieWindow: "Not publicly specified",
    payoutPlatform: "Direct",
    payoutMethod: "Wise (min $100 + 3 paying users)",
    signupUrl: "https://www.make.com/en/affiliate",
  },
  n8n: {
    toolSlug: "n8n",
    programName: "n8n Cloud Affiliate Program",
    commissionSummary: "30% recurring",
    recurringWindow: "12 months on n8n Cloud net revenue",
    cookieWindow: "Not publicly specified",
    payoutPlatform: "PartnerStack",
    payoutMethod: "PayPal (min EUR 100)",
    signupUrl: "https://dash.partnerstack.com/application?company=n8n&group=affiliates2025",
  },
  firecrawl: {
    toolSlug: "firecrawl",
    programName: "Firecrawl Affiliate Program",
    commissionSummary: "25% recurring (12 mo), then 15% ongoing",
    recurringWindow: "12 months at 25%, ongoing 15% lifetime",
    cookieWindow: "Not publicly specified",
    payoutPlatform: "Dub Partners",
    payoutMethod: "PayPal / Bank transfer",
    signupUrl: "https://partners.dub.co/firecrawl",
    referralUrl: "https://firecrawl.link/xiang-li",
  },
  apify: {
    toolSlug: "apify",
    programName: "Apify Affiliate Program",
    commissionSummary: "20% first 3 mo, then 30% recurring",
    recurringWindow: "Ongoing up to per-customer cap ($2,500–$5,000 tier)",
    cookieWindow: "Not publicly specified",
    payoutPlatform: "FirstPromoter",
    payoutMethod: "Wise / PayPal / Bank (min $100 + 3 customers)",
    signupUrl: "https://affiliate.apify.com/",
  },
  "originality-ai": {
    toolSlug: "originality-ai",
    programName: "Originality.ai Affiliate Program",
    commissionSummary: "25% recurring",
    recurringWindow: "Up to 12 months",
    cookieWindow: "90 days",
    payoutPlatform: "Rewardful",
    payoutMethod: "PayPal (min $50)",
    signupUrl: "https://originality-ai-1.getrewardful.com/signup",
  },
  consensus: {
    toolSlug: "consensus",
    programName: "Consensus Partner Program",
    commissionSummary: "30% recurring",
    recurringWindow: "First 12 months",
    cookieWindow: "Displayed inside PartnerStack",
    payoutPlatform: "PartnerStack",
    payoutMethod: "PartnerStack payout options (confirm in portal)",
    signupUrl: "https://market.partnerstack.com/page/consensus",
  },
  gptzero: {
    toolSlug: "gptzero",
    programName: "GPTZero Affiliate Program",
    commissionSummary: "30% recurring",
    recurringWindow: "First 6 months",
    cookieWindow: "60 days",
    payoutPlatform: "Rewardful",
    payoutMethod: "PayPal (min $20 monthly)",
    signupUrl: "https://gptzero.getrewardful.com/signup",
    referralUrl: "https://gptzero.me?via=xiang",
  },
  elevenlabs: {
    toolSlug: "elevenlabs",
    programName: "ElevenLabs Affiliate Program",
    commissionSummary: "22% recurring",
    recurringWindow: "First 12 months",
    cookieWindow: "Not publicly specified",
    payoutPlatform: "PartnerStack",
    payoutMethod: "PartnerStack payout options (confirm in portal)",
    signupUrl: "https://elevenlabs.io/affiliates",
  },
  jasper: {
    toolSlug: "jasper",
    programName: "Jasper Affiliate Program",
    commissionSummary: "25% recurring (30% at 100+ conversions/yr)",
    recurringWindow: "First 12 months",
    cookieWindow: "Set duration in FirstPromoter",
    payoutPlatform: "FirstPromoter",
    payoutMethod: "PayPal / Wise",
    signupUrl: "https://www.jasper.ai/legal/affiliates",
  },
  "wordvice-ai": {
    toolSlug: "wordvice-ai",
    programName: "Wordvice AI Affiliate Program",
    commissionSummary: "20% recurring",
    recurringWindow: "Every recurring payment",
    cookieWindow: "30 days",
    payoutPlatform: "Tolt / Rewardful",
    payoutMethod: "PayPal",
    signupUrl: "https://wordvice.ai/affiliates",
    referralUrl: "https://wordvice.ai/?ref=xiang",
  },
  paperpal: {
    toolSlug: "paperpal",
    programName: "Paperpal Affiliate Program",
    commissionSummary: "30% per sale (non-recurring)",
    recurringWindow: "Non-recurring; one commission per sale",
    cookieWindow: "60 days",
    payoutPlatform: "Direct",
    payoutMethod: "PayPal and Payoneer",
    signupUrl: "https://paperpal.com",
    referralUrl:
      "https://paperpal.com/?linkId=lp_726731&sourceId=paperpilotlab&tenantId=paperpal",
  },
  heygen: {
    toolSlug: "heygen",
    programName: "HeyGen Affiliate Creator Program",
    commissionSummary: "20%–30% tiered recurring",
    recurringWindow: "6 months",
    cookieWindow: "30 days",
    payoutPlatform: "Direct",
    payoutMethod: "PayPal (min $100)",
    signupUrl: "https://www.heygen.com/geniverse/affiliate-program",
  },
};

/** Official Paperpal URL used when affiliate tracking is not allowed. */
export const PAPERPAL_OFFICIAL_URL = "https://paperpal.com/";

export function getOutboundUrl(
  toolSlug: string,
  officialWebsite: string,
  options?: {
    /**
     * Paperpal's affiliate terms prohibit cross-promotion with competing
     * products. Keep the Paperpal affiliate URL only on the dedicated
     * Paperpal tool page.
     */
    allowPaperpalAffiliate?: boolean;
  },
): {
  url: string;
  isAffiliateActive: boolean;
} {
  if (toolSlug === "paperpal" && !options?.allowPaperpalAffiliate) {
    return {
      url: PAPERPAL_OFFICIAL_URL,
      isAffiliateActive: false,
    };
  }

  const meta = VERIFIED_RECURRING_AFFILIATES[toolSlug];
  if (meta?.referralUrl) {
    return { url: meta.referralUrl, isAffiliateActive: true };
  }
  return { url: officialWebsite, isAffiliateActive: false };
}

export function getActiveAffiliateDisclosure(toolSlug: string): string {
  if (toolSlug === "paperpal") {
    return `The outbound link below is a verified affiliate link (rel="sponsored"). LabBench Index may earn a non-recurring 30% commission per Paperpal sale, at no extra cost to you. Editorial scores remain independent.`;
  }
  return `The outbound link below is a verified affiliate link (rel="sponsored"). LabBench Index may earn a recurring commission if you subscribe, at no extra cost to you. Editorial scores remain independent.`;
}
