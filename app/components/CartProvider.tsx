"use client";

import { usePathname } from "next/navigation";
import { supplement } from "@/lib/prenom";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type CartItem = {
  firstName?: string;
  dedication?: string;
  variantId: number;
  handle: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  maxQuantity: number;
};

type CartContextType = {
  preview: boolean;
  items: CartItem[];
  totalItems: number;
  subtotal: number;

  addItem: (item: CartItem) => void;
  removeItem: (variantId: number, firstName?: string, dedication?: string) => void;
  setQuantity: (
    variantId: number,
    quantity: number, firstName?: string, dedication?: string
  ) => void;
  clearCart: () => void;
};

const CartContext =
  createContext<CartContextType | null>(null);

const STORAGE_KEY = "ariam-cart";

export default function CartProvider({
  children,
  preview = false,
}: {
  preview?: boolean;
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart =
        window.localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsed = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          const personal = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
          setItems([...parsed, ...(Array.isArray(personal) ? personal : [])]);
        }
      }
    } catch (error) {
      console.error(
        "Erreur chargement panier :",
        error
      );
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.filter(i => !i.firstName)));
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items.filter(i => i.firstName)));
    } catch { /* Continue with the in-memory cart. */ }
  }, [items, loaded]);

  const pathname = usePathname();
  const hasItems = items.length > 0;
  useEffect(() => {
    if (!loaded || !hasItems || preview || pathname !== "/panier") return;
    const controller = new AbortController();
    fetch("/api/cart-prices", {cache: "no-store", signal: controller.signal})
      .then(res => res.ok ? res.json() : {})
      .then((prices: Record<string, number>) => {
        if (controller.signal.aborted) return;
        setItems(current => current.map(item => {
          const base = prices[item.variantId];
          if (!Number.isFinite(base)) return item;
          const price = Math.round((base + (item.firstName ? supplement : 0)) * 100) / 100;
          return price === item.price ? item : {...item, price};
        }));
      }).catch(() => { /* Rechecked before redirecting to Shopify. */ });
    return () => controller.abort();
  }, [loaded, hasItems, preview, pathname]);

  function addItem(item: CartItem) {
    setItems((currentItems) => {
      const existing =
        currentItems.find(
          (current) =>
            current.variantId === item.variantId && current.firstName === item.firstName && current.dedication === item.dedication
        );

      if (existing) {
        return currentItems.map((current) => {
          if (
            current.variantId !== item.variantId || current.firstName !== item.firstName || current.dedication !== item.dedication
          ) {
            return current;
          }

          return {
            ...current,
            quantity: Math.min(
              current.quantity + item.quantity,
              current.maxQuantity
            ),
          };
        });
      }

      return [
        ...currentItems,
        {
          ...item,
          quantity: Math.min(
            item.quantity,
            item.maxQuantity
          ),
        },
      ];
    });
  }

  function removeItem(variantId: number, firstName?: string, dedication?: string) {
    setItems((currentItems) =>
      currentItems.filter(
        (item) =>
          item.variantId !== variantId || item.firstName !== firstName || item.dedication !== dedication
      )
    );
  }

  function setQuantity(
    variantId: number,
    quantity: number, firstName?: string, dedication?: string
  ) {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.variantId !== variantId || item.firstName !== firstName || item.dedication !== dedication) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(
            1,
            Math.min(
              quantity,
              item.maxQuantity - currentItems.reduce((sum, other) => sum + (other !== item && other.variantId === variantId ? other.quantity : 0), 0)
            )
          ),
        };
      })
    );
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.quantity,
        0
      ),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total +
          item.price * item.quantity,
        0
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        preview,
        items,
        totalItems,
        subtotal,
        addItem,
        removeItem,
        setQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart doit être utilisé dans CartProvider"
    );
  }

  return context;
}