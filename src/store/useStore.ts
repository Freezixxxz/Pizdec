import { create } from "zustand";
import { persist } from "zustand/middleware";
import database from "@/data/database.json";

export interface Product {
  id: number;
  title: string;
  price?: number;
  basePrice: number;
  discountPercent: number;
  img: string;
  categories: string[];
  description?: string;
  rating?: number;
}

export interface PurchasedItem extends Product {
  purchaseDate: string;
  purchasePrice: number;
}

interface StoreState {
  products: Product[];
  cart: Product[];
  favorites: Product[];
  purchasedItems: PurchasedItem[];
  balance: number;

  // --- НОВЫЕ ПОЛЯ ДЛЯ АВТОРИЗАЦИИ ---
  isLoggedIn: boolean;
  userName: string;
  login: (name: string) => void;
  logout: () => void;
  // ----------------------------------

  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  toggleFavorite: (product: Product) => void;
  addProduct: (product: Product) => void;
  checkout: (totalCost: number) => boolean;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: database.products,
      cart: [],
      favorites: [],
      purchasedItems: [],
      balance: 5000,

      // --- ЛОГИКА АВТОРИЗАЦИИ ---
      isLoggedIn: false, // По умолчанию гость
      userName: "",

      login: (name) =>
        set({
          isLoggedIn: true,
          userName: name,
          balance: 5000, // При регистрации всегда даем 5000 стартовых
        }),

      logout: () =>
        set({
          isLoggedIn: false,
          userName: "",
          cart: [], // Очищаем корзину при выходе
          purchasedItems: [],
          favorites: [],
        }),
      // --------------------------

      addToCart: (product) =>
        set((state) => {
          if (state.cart.find((item) => item.id === product.id)) return state;
          return { cart: [...state.cart, product] };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ cart: [] }),

      toggleFavorite: (product) =>
        set((state) => {
          const isExist = state.favorites.find(
            (item) => item.id === product.id,
          );
          if (isExist) {
            return {
              favorites: state.favorites.filter(
                (item) => item.id !== product.id,
              ),
            };
          }
          return { favorites: [...state.favorites, product] };
        }),

      addProduct: (product) =>
        set((state) => ({
          products: [product, ...state.products],
        })),

      checkout: (totalCost) => {
        const state = get();
        if (state.balance < totalCost) return false;
        const date = new Date().toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "long",
        });

        const newPurchases = state.cart.map((item) => {
          const finalPrice =
            item.discountPercent > 0
              ? Math.round(item.basePrice * (1 - item.discountPercent / 100))
              : item.basePrice;
          return { ...item, purchaseDate: date, purchasePrice: finalPrice };
        });

        set({
          balance: state.balance - totalCost,
          purchasedItems: [...newPurchases, ...state.purchasedItems],
          cart: [],
        });
        return true;
      },
    }),
    {
      name: "leshop-storage-v3", // <-- Обновили кэш, чтобы применилась авторизация!
    },
  ),
);
