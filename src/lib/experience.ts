/** Display-only campaign values. No financial entitlements are granted here. */
export const CAMPAIGN_STARTED_AT = Date.UTC(2026, 11, 5, 2, 24);
export const CAMPAIGN_DAYS = 25;
export const LISTING_AT = CAMPAIGN_STARTED_AT + CAMPAIGN_DAYS * 86400000;
export const CONTEST_POOL = 30000;
export const USER_PRIZE_POOL = 15000;
export const CHANNEL_PRIZE_POOL = 15000;
export const characters = [
  {
    id: "clover",
    name: "Clover",
    subtitle: "A little luck. A new beginning.",
    theme: "clover",
    rarity: "Original",
  },
  {
    id: "drop",
    name: "Aqua",
    subtitle: "Calm energy. Endless possibilities.",
    theme: "aqua",
    rarity: "Rare",
  },
  {
    id: "flower",
    name: "Bloom",
    subtitle: "Make every day a little brighter.",
    theme: "bloom",
    rarity: "Epic",
  },
  {
    id: "star",
    name: "Nova",
    subtitle: "A world of your own.",
    theme: "nova",
    rarity: "Legendary",
  },
  {
    id: "ghost",
    name: "Ghost",
    subtitle: "Quietly extraordinary.",
    theme: "ghost",
    rarity: "Rare",
  },
  { id: "cloud", name: "Nimbus", subtitle: "Light as air.", theme: "nimbus", rarity: "Epic" },
  { id: "cat", name: "Mochi", subtitle: "Always curious.", theme: "mochi", rarity: "Epic" },
  {
    id: "droid",
    name: "Orbit",
    subtitle: "Built for tomorrow.",
    theme: "orbit",
    rarity: "Legendary",
  },
  {
    id: "alien",
    name: "Cosmo",
    subtitle: "Beyond the ordinary.",
    theme: "cosmo",
    rarity: "Legendary",
  },
  {
    id: "mech",
    name: "Titan",
    subtitle: "A force of nature.",
    theme: "titan",
    rarity: "Legendary",
  },
] as const;
export type CharacterId = (typeof characters)[number]["id"];
export function campaignRemaining(now: number) {
  return Math.max(0, LISTING_AT - now);
}
export function channelUsername(value: string) {
  const clean = value
    .trim()
    .replace(/^https?:\/\/t\.me\//, "")
    .replace(/^@/, "")
    .replace(/\/$/, "");
  return /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(clean) ? clean : null;
}
export function experienceHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — CEYO` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — CEYO` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
