import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  size?: string;
  color?: string;
  variantId?: string;
  maxQuantity?: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  calculateTotals: () => void;
  isItemInCart: (variantId: string) => boolean;
}

// Dummy data for demonstration
const dummyItems: CartItem[] = [
  {
    id: "1",
    name: "Air Max 270",
    price: 120.00,
    quantity: 1,
    image: "/shoes/shoe-1.jpg",
    size: "M",
    color: "Black",
    variantId: "variant-1",
    maxQuantity: 5,
  },
  {
    id: "2",
    name: "Jordan Retro",
    price: 150.00,
    quantity: 2,
    image: "/shoes/shoe-2.webp",
    size: "L",
    color: "White",
    variantId: "variant-2",
    maxQuantity: 3,
  },
  {
    id: "3",
    name: "Running Pro",
    price: 89.99,
    quantity: 1,
    image: "/shoes/shoe-3.webp",
    size: "S",
    color: "Blue",
    variantId: "variant-3",
    maxQuantity: 10,
  },
];

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: dummyItems, // Start with dummy data
      total: 0,
      subtotal: 0,
      shipping: 0,
      tax: 0,

      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find((i) => i.variantId === item.variantId);

        if (existingItem) {
          const newQuantity = existingItem.quantity + 1;
          if (existingItem.maxQuantity && newQuantity > existingItem.maxQuantity) {
            return; // Don't add if exceeds max quantity
          }
          set({
            items: items.map((i) =>
              i.variantId === item.variantId ? { ...i, quantity: newQuantity } : i
            ),
          });
        } else {
          set({
            items: [...items, { ...item, quantity: 1 }],
          });
        }

        get().calculateTotals();
      },

      removeItem: (id) => {
        const items = get().items.filter((item) => item.id !== id);
        set({ items });
        get().calculateTotals();
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const items = get().items.map((item) => {
          if (item.id === id) {
            const maxQty = item.maxQuantity || 99;
            return { ...item, quantity: Math.min(quantity, maxQty) };
          }
          return item;
        });
        set({ items });
        get().calculateTotals();
      },

      clearCart: () => set({ items: [], total: 0, subtotal: 0, shipping: 0, tax: 0 }),

      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      calculateTotals: () => {
        const items = get().items;
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shipping = subtotal > 100 ? 0 : 9.99;
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + shipping + tax;

        set({ subtotal, shipping, tax, total });
      },

      isItemInCart: (variantId) => {
        return get().items.some(item => item.variantId === variantId);
      },
    }),
    {
      name: 'cart-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.calculateTotals();
        }
      },
    }
  )
);