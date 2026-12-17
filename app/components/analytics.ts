import type { CartItem } from "./CartProvider";

const ga = "G-PFB9DEQXLG";
const pixel = "2618225628605002";
type Send = (...args: unknown[]) => void;
type Pixel = Send & { callMethod?: Send; queue: unknown[][]; loaded: boolean; version: string; push?: Send };
type Client = Window & { dataLayer?: unknown[]; gtag?: Send; fbq?: Pixel; _fbq?: Pixel };
function load(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}
let lastPage = "";
export function startMeasurement(stats: boolean, ads: boolean, path: string) {
  const w = window as Client;
  if (stats && !w.gtag) {
    w.dataLayer ??= [];
    w.gtag = function () { w.dataLayer?.push(arguments); };
    w.gtag("js", new Date());
    w.gtag("config", ga, {allow_google_signals:false, allow_ad_personalization_signals:false});
    load("https://www.googletagmanager.com/gtag/js?id=" + ga);
  }
  if (stats) window.dispatchEvent(new Event("ariam:stats-ready"));
  if (!ads) return;
  if (!w.fbq) {
    const send: Pixel = Object.assign((...args: unknown[]) => {
      if (send.callMethod) send.callMethod(...args);
      else send.queue.push(args);
    }, {queue: [] as unknown[][], loaded: true, version: "2.0"});
    send.push = send;
    w.fbq = w._fbq = send;
    send("set", "autoConfig", false, pixel);
    send("init", pixel);
    load("https://connect.facebook.net/en_US/fbevents.js");
  }
  if (lastPage !== path) {
    w.fbq("trackSingle", pixel, "PageView");
    if (path.startsWith("/produits/")) w.fbq("trackSingle", pixel, "ViewContent", {content_name: document.title});
    lastPage = path;
  }
}

export function revoke(stats: boolean, ads: boolean) {
  if (stats) Object.assign(window, {["ga-disable-" + ga]: true});
  if (ads) (window as Client).fbq?.("consent", "revoke");
  for (const entry of document.cookie.split(";")) {
    const key = entry.split("=")[0].trim();
    if ((stats && /^_ga($|_)/.test(key)) || (ads && /^_fb[pc]$/.test(key))) {
      for (const domain of ["", "; Domain=lescahiersdeariam.fr", "; Domain=" + location.hostname])
        document.cookie = key + "=; Max-Age=0; Path=/" + domain;
    }
  }
}

export async function trackCart(event: "add_to_cart" | "begin_checkout" | "view_item" | "view_cart" | "remove_from_cart", items: CartItem[]) {
  try {
    const w = window as Client;
    const value = Number(items.reduce((sum, i) => sum + i.quantity * i.price, 0).toFixed(2));
    const checkout = event === "begin_checkout";
    const ads = (checkout || event === "add_to_cart") && localStorage.getItem("ariam-meta") === "yes" && !!w.fbq;
    if (ads) w.fbq?.("trackSingle", pixel, checkout ? "InitiateCheckout" : "AddToCart", {
      value, currency: "EUR", content_type: "product",
      content_ids: items.map(i => String(i.variantId)),
      num_items: items.reduce((sum, i) => sum + i.quantity, 0)
    });
    const stats = localStorage.getItem("ariam-measurement") === "yes" && !!w.gtag;
    if (!ads && !stats) return;
    await new Promise<void>(resolve => {
      if (checkout) window.setTimeout(resolve, stats ? 500 : 150);
      if (stats) w.gtag?.("event", event, {
        send_to: ga, currency: "EUR", value,
        items: items.map(i => ({
          item_id: String(i.variantId), item_name: i.title, price: i.price, quantity: i.quantity
        })),
        ...(checkout ? {event_callback: resolve, event_timeout: 450} : {})
      });
      if (!checkout) resolve();
    });
  } catch { /* Never block the cart when tracking is unavailable. */ }
}
