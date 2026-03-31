import { clsx } from "clsx";

/**
 * Merge class names conditionally
 * @param  {...any} inputs - class values
 * @returns {string}
 */
export function cn(...inputs) {
  return clsx(inputs);
}
