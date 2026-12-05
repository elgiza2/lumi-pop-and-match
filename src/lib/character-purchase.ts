import type { CharacterId } from "./experience";

/** Proposed catalogue prices only; no purchases or paid rewards are granted here. */
const prices: Record<CharacterId, number> = {
  clover: 0,
  drop: 3,
  flower: 25,
  star: 100,
  ghost: 250,
  cloud: 500,
  cat: 1000,
  droid: 2000,
  alien: 3500,
  mech: 5000,
};
export function characterPurchase(id: CharacterId) {
  return { free: id === "clover", currency: "GRAM" as const, price: prices[id] };
}
