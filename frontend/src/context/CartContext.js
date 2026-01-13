import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add item to cart
  const addToCart = (product, size, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item._id === product._id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { ...product, size, quantity }];
      }
    });
  };

  // Update quantity
  const updateCartItemQuantity = (productId, size, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove item
  const removeFromCart = (productId, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item._id === productId && item.size === size))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Load cart on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          // Logged-in user → fetch from backend
          const { data } = await API.get("/cart");
          setCartItems(data.items || []);
        } else {
          // Guest → load from localStorage
          const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
          setCartItems(storedCart);
        }
      } catch (err) {
        console.error("Failed to load cart", err);
      } finally {
        setLoading(false);
      }
    };
    loadCart();
  }, []);

  // Save guest cart to localStorage
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        setCartItems,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
