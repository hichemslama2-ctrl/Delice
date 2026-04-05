import { create } from 'zustand';
import { CartItem, Product } from './types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, isSubscription?: boolean) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  addItem: (product, isSubscription = false) => {
    set((state) => {
      const existingItem = state.items.find(item => item.id === product.id && item.isSubscription === isSubscription);
      if (existingItem) {
        return {
          items: state.items.map(item => 
            item.id === product.id && item.isSubscription === isSubscription
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return { items: [...state.items, { ...product, quantity: 1, isSubscription }] };
    });
  },
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter(item => item.id !== productId)
    }));
  },
  updateQuantity: (productId, quantity) => {
    set((state) => ({
      items: state.items.map(item => 
        item.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item
      ).filter(item => item.quantity > 0)
    }));
  },
  clearCart: () => set({ items: [] }),
  total: () => {
    return get().items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  },
}));
