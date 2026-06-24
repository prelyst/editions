// Indian-grouping rupee formatter — matches the prototype's formatINR().
// e.g. 1234567 -> "₹12,34,567"
export function formatINR(n: number): string {
  let s = Math.round(n).toString();
  let last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  if (rest) last3 = "," + last3;
  rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return "₹" + rest + last3;
}
