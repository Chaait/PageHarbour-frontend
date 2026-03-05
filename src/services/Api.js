import axios from "axios";
import Cookies from "js-cookie";

const API = axios.create({
  baseURL: "https://pageharbour-backend.onrender.com",
});

// Attach token automatically if exists
API.interceptors.request.use((req) => {
  const token = Cookies.get("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;