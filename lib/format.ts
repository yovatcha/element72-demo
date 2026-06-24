// THB currency, no decimals: 1950 -> "฿1,950"
export function baht(n: number): string {
  return "฿" + n.toLocaleString("en-US");
}

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING = 120;

export function shippingFor(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}
