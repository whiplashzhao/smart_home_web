/**
 * Cart store placeholder for future e-commerce.
 * Not exposed in UI; add real implementation when enabling cart.
 */

export interface CartItem {
  id: string;
  name: string;
  price: number;
  currency: string;
  quantity: number;
  image?: string;
}

const storageKey = "smart_home_cart";

function getItems(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setItems(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export const cart = {
  getItems,
  addItem(_item: Omit<CartItem, "quantity">, _quantity = 1) {
    const items = getItems();
    // Placeholder: no-op or append when cart is enabled
    setItems(items);
  },
  removeItem(_id: string) {
    const items = getItems();
    setItems(items.filter((i) => i.id !== _id));
  },
  clear() {
    setItems([]);
  },
};
