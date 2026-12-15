import type { CartItem } from "./CartProvider";

export function trackCart(event: "view_item" | "add_to_cart" | "begin_checkout", items: CartItem[]) {
  try {
    if (localStorage.getItem("ariam-measurement") !== "yes") return false;
    const g = window as Window & { gtag?: (...args: unknown[]) => void };
    if (!g.gtag) return false;
    g.gtag("event", event, {
      currency: "EUR",
      value: Number(items.reduce((sum, i) => sum + i.quantity * i.price, 0).toFixed(2)),
      items: items.map(i => ({
        item_id: String(i.variantId), item_name: i.title, price: i.price, quantity: i.quantity
      }))
    });
    return true;
  } catch { return false; }
}
