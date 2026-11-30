import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// প্রতিটি রিকোয়েস্টের সাথে টোকেন পাঠানো
API.interceptors.request.use((req) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
  if (userInfo?.token) {
    req.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return req;
});

// অন্য ব্রাউজারে লগইন হলে সাথে সাথে এই ব্রাউজারটি অটো-লগআউট হয়ে যাবে
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.response?.data?.code === 'SESSION_EXPIRED') {
      localStorage.removeItem('userInfo');
      alert(error.response.data.message);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
