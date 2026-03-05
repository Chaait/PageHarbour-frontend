import { createContext, useEffect, useState } from "react";
import API from "../services/Api";
import Cookies from "js-cookie";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchFavorites = async () => {
    try {
      const { data } = await API.get("/api/favorites");
      setFavorites(data);
    } catch (err) {
      console.log(err);
    }
  };

  const addToFavorites = async (bookId) => {
    await API.post("/api/favorites", { bookId });
    fetchFavorites();
  };

  const removeFromFavorites = async (favId) => {
    await API.delete(`/api/favorites/${favId}`);
    fetchFavorites();
  };

useEffect(() => {
  if (user) {
    fetchFavorites();
  } else {
    setFavorites([]);
  }
}, [user]);

  return (
    <FavoriteContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};