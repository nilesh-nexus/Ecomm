import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "../types/Product";
import { Quantity } from "../types/Quantity";
import { CartProduct } from "../types/CartProduct";

interface State {
  cart: CartProduct[];
  totalItem: number;
  totalPrice: number;
}

interface Action {
  addToCart: (item: Product, quantity: Quantity) => void;
  removeFromCart: (item: Product) => void;
  increaseItem: (item: Product) => void;
  decreaseItem: (item: Product) => void;
}

const INITIAL_STATE: State = {
  cart: [],
  totalItem: 0,
  totalPrice: 0,
};

export const useCartStore = create(
  persist<State & Action>(
    (set, get) => ({
      ...INITIAL_STATE,

      addToCart: (product: Product, quantity: Quantity) => {
        console.log("Adding to cart:", product, quantity);
        const cart = get().cart;
        const existingItem = cart.find(item => item.id === product.id);
        const qtyToAdd = quantity.quantity ?? 1;

          if (existingItem) {
            console.log("Item exists, updating quantity");
          } else {
            console.log("Adding new item");
          }

        if (existingItem) {
          const updatedCart = cart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + qtyToAdd }
              : item
          );
          set(state => ({
            cart: updatedCart,
            totalItem: state.totalItem + qtyToAdd,
            totalPrice: state.totalPrice + Number(product.price) * qtyToAdd,
          }));
        } else {
          const newItem: CartProduct = { ...product, quantity: qtyToAdd };
          set(state => ({
            cart: [...cart, newItem],
            totalItem: state.totalItem + qtyToAdd,
            totalPrice: state.totalPrice + Number(product.price) * qtyToAdd,
          }));
        }
      },

      removeFromCart: (product: Product) => {
        const cart = get().cart;
        const cartItem = cart.find(item => item.id === product.id);

        if (cartItem) {
          set(state => ({
            cart: state.cart.filter(item => item.id !== cartItem.id),
            totalItem: state.totalItem - cartItem.quantity,
            totalPrice: state.totalPrice - Number(cartItem.price) * cartItem.quantity,
          }));
        }
      },

      increaseItem: (product: Product) => {
        const cart = get().cart;
        const cartItem = cart.find(item => item.id === product.id);
        if (cartItem) {
          const updatedCart = cart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
          set(state => ({
            cart: updatedCart,
            totalItem: state.totalItem + 1,
            totalPrice: state.totalPrice + Number(product.price),
          }));
        }
      },

      decreaseItem: (product: Product) => {
        const cart = get().cart;
        const cartItem = cart.find(item => item.id === product.id);
        if (cartItem && cartItem.quantity > 1) {
          const updatedCart = cart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          );
          set(state => ({
            cart: updatedCart,
            totalItem: state.totalItem - 1,
            totalPrice: state.totalPrice - Number(product.price),
          }));
        } else if (cartItem && cartItem.quantity === 1) {
          get().removeFromCart(product);
        }
      },

      clearCart: () => set({ ...INITIAL_STATE }),

    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
