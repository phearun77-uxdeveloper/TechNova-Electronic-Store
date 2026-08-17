import { CURRENCY } from "../constants";

export function formatPrice(value) {
  const n = Number(value) || 0;
  return `${CURRENCY}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatCompactPrice(value) {
  const n = Number(value) || 0;
  return `${CURRENCY}${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function classNames(...args) {
  return args.filter(Boolean).join(" ");
}
