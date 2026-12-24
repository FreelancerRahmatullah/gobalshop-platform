import axios from "axios";

const LIVE_BACKEND_URL = "https://gobalshop-platform.onrender.com";
const envUrl = import.meta.env.VITE_API_URL;
const baseURL = envUrl && !envUrl.includes("localhost") ? envUrl : LIVE_BACKEND_URL;

const API = axios.create({ baseURL });

// রিকোয়েস্টের সাথে টোকেন পাঠানো
API.interceptors.request.use((config) => {
  const savedUser = localStorage.getItem("userInfo");
  if (savedUser) {
    try {
      const parsed = JSON.parse(savedUser);
      if (parsed?.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      }
    } catch {
      localStorage.removeItem("userInfo");
    }
  }
  return config;
});

// শুধুমাত্র প্রোফাইল চেক বা সেশন লক এরর হলেই অটো-লগআউট করবে, অর্ডার প্লেস করার সময় নয়
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const reqUrl = error.config?.url || "";
    const msg = (error.response?.data?.message || "").toLowerCase();

    if (
      error.response?.status === 401 &&
      (reqUrl.includes("/users/profile") || msg.includes("another device"))
    ) {
      localStorage.removeItem("userInfo");
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default API;
