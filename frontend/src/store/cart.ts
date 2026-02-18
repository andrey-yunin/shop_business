import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '../types';

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product) => {
        const { items } = get();
        const existingItem = items.find((item) => item.id === product.id);

        if (existingItem) {
          // Если товар уже в корзине, увеличиваем количество, если сток позволяет
          if (existingItem.quantity < product.stock) {
            set({
              items: items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            });
          }
        } else {
          // Иначе, добавляем новый товар, только если он есть в наличии
          if (product.stock > 0) {
            set({ items: [...items, { ...product, quantity: 1 }] });
          }
        }
      },

      removeFromCart: (productId) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        });
      },

      increaseQuantity: (productId) => {
        const { items } = get();
        set({
          items: items.map((item) => {
            if (item.id === productId) {
               if (item.quantity < item.stock) {
                 return { ...item, quantity: item.quantity + 1 };
               }
               return item;
            }
            return item;
          }),
        });
      },

      decreaseQuantity: (productId) => {
        const currentItems = get().items;
        const itemToDecrease = currentItems.find((item) => item.id === productId);

        if (itemToDecrease) {
          if (itemToDecrease.quantity > 1) {
            set({
              items: currentItems.map((item) =>
                item.id === productId
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              ),
            });
          } else {
            // Если количество 1, удаляем именно этот товар через filter по ID
            set({
              items: currentItems.filter((item) => item.id !== productId),
            });
          }
        }
      },

      clearCart: () => {
        set({ items: [] });
      },

      totalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);