import { calculateOrder, type CheckoutItem } from "./order";
import { getProductById } from "./products";

export const NEW_YEAR_START = Date.parse("2026-12-31T00:00:00+05:30");
export const NEW_YEAR_END = Date.parse("2027-01-04T00:00:00+05:30");
export const NEW_YEAR_CODE = "2027";
export const NEW_YEAR_PRICE = 699;

export function isNewYearActive(now = Date.now()) {
  return now >= NEW_YEAR_START && now < NEW_YEAR_END;
}

export function newYearDiscount(items?: CheckoutItem[], now = Date.now()) {
  if (!isNewYearActive(now)) {
    return { valid: false, error: "The New Year offer is inactive. Refresh your cart to review current prices.", discount: 0, coupon: null };
  }
  if (!items?.length || items.some(({ productId, quantity }) =>
    !Number.isInteger(quantity) || quantity < 1 || quantity > 20 ||
    getProductById(productId)?.size.toLowerCase() !== "50ml"
  )) {
    return { valid: false, error: "2027 applies only to 50ml perfumes.", discount: 0, coupon: null };
  }
  // The subtotal already includes any quantity break. Only deduct the difference.
  const order = calculateOrder(items);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const discount = Math.max(0, order.total - NEW_YEAR_PRICE * count);
  return {
    valid: true, error: "", discount,
    coupon: { code: NEW_YEAR_CODE, label: "New Year · ₹699 per 50ml bottle with free shipping", type: "flat" as const, value: discount, active: true },
  };
}
