import React, { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

  //  Load cart from localStorage on first render
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  //  Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
    // ✅ Helper: parse price safely
  const parsePrice = (price) => {
    if (typeof price === "number") {
      return Number.isFinite(price) ? price : 0;
    }

    if (!price) return 0;

    let s = String(price).trim();
    s = s.replace(/,/g, "");
    s = s.replace(/[^0-9.-]/g, "");
    s = s.replace(/(?!^)-/g, "");

    const parts = s.split(".");
    if (parts.length > 2) {
      s = parts.shift() + "." + parts.join("");
    }

    const num = parseFloat(s);
    return Number.isFinite(num) ? num : 0;
  };

  //  Add to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, qty: 1 }];
      }
    });
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  //  Increase quantity
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  //  Decrease quantity
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };
    //  Clear cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  //  Total items
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  //  Total price (optional)
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        totalItems,
        totalPrice,
        clearCart,
        parsePrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

//  Custom Hook
export const useCart = () => useContext(CartContext);