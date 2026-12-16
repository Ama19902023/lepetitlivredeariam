"use client";

import { useEffect, useRef } from "react";
import type { CartItem } from "./CartProvider";
import { trackCart } from "./analytics";

// Wait for consent and cart hydration. Quantity changes are separate events.
export function useCommerceView(event: "view_cart" | "view_item", items: CartItem[]) {
  const sent = useRef("");
  useEffect(() => {
    if (!items.length) return;
    const key = event === "view_cart" ? event : event + items[0].variantId;
    function report() {
      if (sent.current === key) return;
      try {
        if (localStorage.getItem("ariam-measurement") !== "yes" ||
            typeof (window as Window & {gtag?: unknown}).gtag !== "function") return;
        sent.current = key;
        void trackCart(event, items);
      } catch { /* Storage can be blocked. */ }
    }
    window.addEventListener("ariam:stats-ready", report);
    report();
    return () => window.removeEventListener("ariam:stats-ready", report);
  }, [event, items]);
}
