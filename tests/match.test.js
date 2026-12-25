import assert from "node:assert/strict";
import { test } from "node:test";

globalThis.window = {};
await import("../public/assets/catalog.js");
await import("../public/assets/match.js");
const match = window.matchIndustry;

const cases = [
  ["Sharma Solar", "", "solar"],
  ["City Hospital", "", "healthcare"],
  ["Dr. Mehta", "root canal, dental cleaning", "healthcare"],
  ["Bright Future Academy", "", "education"],
  ["Gupta Masala Udyog", "", "fmcg"],
  ["Kisan Cattle Feed", "", "fmcg"],
  ["Sunrise Traders", "steel pipes, valves", "manufacturing"],
  ["Sunrise Traders", "sarees, kurtis", "ecommerce"],
  ["Sunrise Traders", "", "manufacturing"],
  ["Royal Collection", "ladies bags and shoes", "ecommerce"],
  ["Zoom EV", "", "ev"],
  ["Green Ride", "electric scooters", "ev"],
  ["Shree Finance", "", "finance"],
  ["NextGen Infotech", "", "ai"],
  ["Pixel Studio", "AI chatbots", "ai"],
  ["Punjabi Dhaba", "", "cafe"],
  ["Power House Gym", "", "gym"],
  ["Glow Beauty Parlour", "", "salon"],
  ["Om Builders", "2 and 3 BHK flats", "realestate"],
  ["Sai Hardware Store", "", "manufacturing"],
  ["Mobile World", "phone covers, chargers", "ecommerce"],
  ["Maira", "", null],
  ["Sharma and Sons", "", null],
];
for (const [name, sells, want] of cases) test(`${name} / ${sells || "no services"} > ${want}`, () => assert.equal(match(name, sells), want));
