import { createContext, useEffect, useState } from "react";
import API from "../services/Api";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {
      const { data } = await API.get("/api/cart");
      setCartItems(data);
    } catch (err) {
      console.log(err);
    }
  };

  const addToCart = async (bookId, quantity) => {
    await API.post("/api/cart", { bookId, quantity });
    fetchCart();
  };

  const updateQuantity = async (cartId, quantity) => {
    await API.put(`/api/cart/${cartId}`, { quantity });
    fetchCart();
  };

  const removeItem = async (cartId) => {
    await API.delete(`/api/cart/${cartId}`);
    fetchCart();
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQuantity, removeItem }}
    >
      {children}
    </CartContext.Provider>
  );
};