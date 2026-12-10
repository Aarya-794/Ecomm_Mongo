"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "aangan-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let savedCart = [];
    try {
      const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      savedCart = Array.isArray(storedCart)
        ? storedCart.filter(
            (item) => item?.product?._id && Number.isInteger(item.quantity) && item.quantity > 0,
          )
        : [];
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY);
    }

    queueMicrotask(() => {
      setItems(savedCart);
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (isReady) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isReady]);

  function addToCart(product) {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product._id === product._id);
      if (existingItem) {
        return currentItems.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }

  function setQuantity(productId, quantity) {
    setItems((currentItems) =>
      quantity < 1
        ? currentItems.filter((item) => item.product._id !== productId)
        : currentItems.map((item) =>
            item.product._id === productId ? { ...item, quantity } : item,
          ),
    );
  }

  function removeFromCart(productId) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product._id !== productId),
    );
  }

  function clearCart() {
    setItems([]);
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + (item.product.price || 0) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{ items, itemCount, subtotal, isReady, addToCart, setQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used inside CartProvider.");
  }
  return cart;
}