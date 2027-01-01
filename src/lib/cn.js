/**
 * Lightweight className combiner for composing Tailwind and design-system classes.
 */
export function cn(...classes) {
  return classes.flat(Infinity).filter(Boolean).join(' ')
}
