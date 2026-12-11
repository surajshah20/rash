/**
 * Format an integer using Nepali digit grouping (3 digits, then groups of 2),
 * prefixed with "NPR ". Example: 103188 -> "NPR 1,03,188".
 */
export function formatNpr(amount: number): string {
  const n = Math.max(0, Math.round(amount));
  const str = String(n);
  if (str.length <= 3) return `NPR ${str}`;
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `NPR ${rest},${lastThree}`;
}
