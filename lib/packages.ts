export type Package = {
  name: string;
  duration: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  audience?: string; // small tag shown on the card, e.g. "For newly opening businesses"
  note?: string;     // eligibility line shown under the description
};

export const PACKAGES: Package[] = [
  {
    name: "Opening",
    duration: "15 Days",
    price: 6999,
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
    description: "Establish a lasting presence in the market.",
    features: [
      "Strong Market Presence",
      "Continuous Audience Reach",
      "Maximum Brand Engagement",
    ],
  },
];