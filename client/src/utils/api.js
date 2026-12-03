import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});


// শুধুমাত্র বর্তমান ট্যাবের sessionStorage থেকে টোকেন নেওয়া হবে
API.interceptors.request.use((req) => {
  const userInfo = JSON.parse(sessionStorage.getItem('userInfo') || 'null');
  if (userInfo?.token) {
    req.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return req;
});

// সেশন এক্সপায়ার বা অন্য ডিভাইসে লগইন হলে অটো-লগআউট
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.response?.data?.code === 'SESSION_EXPIRED') {
      sessionStorage.removeItem('userInfo');
      localStorage.removeItem('userInfo');
      alert(error.response.data.message);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
