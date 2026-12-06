import axios from "axios";

// মোবাইল অ্যাপ ও ওয়েবসাইট উভয়ের জন্য সরাসরি লাইভ Render ব্যাকএন্ড URL
const LIVE_BACKEND_URL = "https://gobalshop-platform.onrender.com/api";
const envUrl = import.meta.env.VITE_API_URL;
const baseURL = envUrl && !envUrl.includes("localhost") ? envUrl : LIVE_BACKEND_URL;

const API = axios.create({ baseURL });

API.interceptors.request.use((config) => {
  const savedUser = localStorage.getItem("userInfo");
  if (savedUser) {
    const parsed = JSON.parse(savedUser);
    if (parsed?.token) {
      config.headers.Authorization = `Bearer ${parsed.token}`;
    }
  }
  return config;
});

export default API;
