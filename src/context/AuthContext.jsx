import { createContext, useState, useEffect } from "react";
import {jwtDecode} from "jwt-decode";
import Cookies from "js-cookie";
import API from "../services/Api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const { data } = await API.post("/api/auth/login", {
      email,
      password,
    });

    Cookies.set("token", data.token, { expires: 1 });
    setUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await API.post("/api/auth/register", {
      name,
      email,
      password,
    });

    Cookies.set("token", data.token, { expires: 1 });
    setUser(data);
    return data;
  };

  const logout = () => {
    Cookies.remove("token");
    setUser(null);
  };

  useEffect(() => {
  const token = Cookies.get("token");

  if (token) {
    try {
      const decoded = jwtDecode(token);

      setUser({
        _id: decoded.id,
         token,
        isAdmin: decoded.isAdmin
      });

    } catch (error) {
      Cookies.remove("token");
      setUser(null);
    }
  }
}, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};