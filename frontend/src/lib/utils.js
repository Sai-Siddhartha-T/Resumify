import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * `cn` - A utility function to conditionally combine Tailwind CSS classes.
 * It uses `clsx` for conditional logic and `twMerge` to intelligently merge Tailwind classes.
 *
 * @param  {...any} inputs - Any number of class values (strings, objects, arrays).
 * @returns {string} - A single merged className string.
 */
export function cn(...inputs) {
  return twMerge(clsx(...inputs));
}
