"use client";

import type { Product } from "@/types/product";

export type CartItem = Product & {
  quantity: number;
};

export const CART_STORAGE_KEY = "iffa-couture-cart";
export const CART_UPDATED_EVENT = "cart:updated";

function isBrowser() {
  return typeof window !== "undefined";
}

function sanitizeQuantity(quantity: number) {
  if (!Number.isFinite(quantity) || quantity < 1) {
    return 1;
  }

  return Math.floor(quantity);
}

function writeCart(items: CartItem[]) {
  if (!isBrowser()) {
    return items;
  }

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
  return items;
}

export function getCart() {
  if (!isBrowser()) {
    return [] as CartItem[];
  }

  const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);

  if (!rawCart) {
    return [] as CartItem[];
  }

  try {
    const parsed = JSON.parse(rawCart) as CartItem[];

    if (!Array.isArray(parsed)) {
      return [] as CartItem[];
    }

    return parsed
      .filter((item) => item && typeof item.id === "string")
      .map((item) => ({
        ...item,
        quantity: sanitizeQuantity(item.quantity)
      }));
  } catch {
    window.localStorage.removeItem(CART_STORAGE_KEY);
    return [] as CartItem[];
  }
}

export function addToCart(product: Product) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    return writeCart(
      cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  }

  return writeCart([
    ...cart,
    {
      ...product,
      quantity: 1
    }
  ]);
}

export function removeFromCart(id: string) {
  return writeCart(getCart().filter((item) => item.id !== id));
}

export function updateQuantity(id: string, qty: number) {
  const nextQuantity = Math.floor(qty);

  if (nextQuantity <= 0) {
    return removeFromCart(id);
  }

  return writeCart(
    getCart().map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: sanitizeQuantity(nextQuantity)
          }
        : item
    )
  );
}

export function clearCart() {
  return writeCart([]);
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}
