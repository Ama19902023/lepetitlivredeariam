import type { CartItem } from "./CartProvider";

export function trackCart(event: "add_to_cart" | "begin_checkout", items: CartItem[]) {
  try {
    if (localStorage.getItem("ariam-measurement") !== "yes") return;
    const g = window as Window & { gtag?: (...args: unknown[]) => void };
    g.gtag?.("event", event, {
      currency: "EUR",
      value: Number(items.reduce((sum, i) => sum + i.quantity * i.price, 0).toFixed(2)),
      items: items.map(i => ({
        item_id: String(i.variantId), item_name: i.title, price: i.price, quantity: i.quantity
      }))
    });
  } catch { /* Measurement must never block the cart. */ }
}
