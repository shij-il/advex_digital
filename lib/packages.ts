export type Package = {
  name: string;
  duration: string;
  price: number;       // regular price
  offerPrice?: number; // festive offer price (shown while the offer is running)
  description: string;
  features: string[];
  popular?: boolean;
  audience?: string; // small tag shown on the card, e.g. "For newly opening businesses"
  note?: string;     // eligibility line shown under the description
};

// ---- Christmas & New Year offer --------------------------------------------
// Offer ends 5 Jan 2027, 11:59:59 PM IST. After this moment the site shows the
// regular prices again automatically (no redeploy needed).
// To change the date later, edit OFFER_END only.
export const OFFER_END = "2027-01-05T23:59:59+05:30";
export const OFFER_END_MS = new Date(OFFER_END).getTime();
export const OFFER_END_LABEL = "5 January 2027";

export const PACKAGES: Package[] = [
  {
    name: "Opening",
    duration: "15 Days",
    price: 6999,
    offerPrice: 5999,
    description: "Announce your grand opening to the crowd at Cravio.",
    features: [
      "Grand-Opening Promo",
      "Quick Brand Awareness",
      "Standard Ad Rotation",
    ],
    // audience: "For newly opening businesses",
    // note: "Meant for newly opening firms.",
  },
  {
    name: "Booster",
    duration: "30 Days",
    price: 12999,
    offerPrice: 10999,
    description: "Build consistent awareness throughout the month.",
    features: [
      "Consistent Brand Exposure",
      "Improved Brand Recall",
      "Balanced Ad Rotation",
    ],
    popular: true,
  },
  {
    name: "Season",
    duration: "90 Days",
    price: 36999,
    offerPrice: 33999,
    description: "Strengthen recognition with extended campaigns.",
    features: [
      "Extended Campaign Reach",
      "Enhanced Brand Recognition",
      "Sustained Public Visibility",
    ],
  },
  {
    name: "Landmark",
    duration: "180 Days",
    price: 70999,
    offerPrice: 64999,
    description: "Establish a lasting presence in the market.",
    features: [
      "Strong Market Presence",
      "Continuous Audience Reach",
      "Maximum Brand Engagement",
    ],
  },
];