import React, { createContext, useState, useEffect } from 'react';
import API from '../utils/api';
import ToastNotification from '../components/ToastNotification';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('userInfo') || 'null');
    } catch {
      return null;
    }
  });

  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState(null);

  // গ্লোবাল প্রফেশনাল টোস্ট নোটিফিকেশন ফাংশন
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    if (localStorage.getItem('userInfo')) {
      localStorage.removeItem('userInfo');
    }
    if (localStorage.getItem('cartItems')) {
      localStorage.removeItem('cartItems');
    }

    fetchProducts();
  }, []);

  // ডাটাবেস থেকে সব প্রোডাক্ট নিয়ে আসা
  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products');
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // অ্যাডমিনের জন্য সব অর্ডার নিয়ে আসা
  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/payments/orders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  // কার্টে প্রোডাক্ট যোগ করা
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existItem = prevItems.find((x) => x._id === product._id);
      let newItems;
      if (existItem) {
        newItems = prevItems.map((x) =>
          x._id === product._id ? { ...x, qty: x.qty + 1 } : x
        );
      } else {
        newItems = [...prevItems, { ...product, qty: 1 }];
      }
      sessionStorage.setItem('cartItems', JSON.stringify(newItems));
      return newItems;
    });
    showToast(`"${product.title}" added to your cart!`, 'success');
  };

  // কার্টে পণ্যের সংখ্যা কমানো বা বাড়ানো
  const updateCartQty = (id, amount) => {
    setCartItems((prevItems) => {
      const newItems = prevItems.map((item) => {
        if (item._id === id) {
          const newQty = item.qty + amount;
          return { ...item, qty: newQty > 0 ? newQty : 1 };
        }
        return item;
      });
      sessionStorage.setItem('cartItems', JSON.stringify(newItems));
      return newItems;
    });
  };

  // কার্ট থেকে রিমুভ করা
  const removeFromCart = (id) => {
    setCartItems((prevItems) => {
      const newItems = prevItems.filter((x) => x._id !== id);
      sessionStorage.setItem('cartItems', JSON.stringify(newItems));
      return newItems;
    });
    showToast('Item removed from cart.', 'error');
  };

  // অর্ডার বা পেমেন্ট সফল হলে পুরো কার্ট খালি করার ফাংশন
  const clearCart = () => {
    sessionStorage.removeItem('cartItems');
    localStorage.removeItem('cartItems');
    setCartItems([]);
  };

  // লগআউট ও কার্ট ক্লিয়ার করা
  const logout = () => {
    sessionStorage.removeItem('userInfo');
    localStorage.removeItem('userInfo');
    sessionStorage.removeItem('cartItems');
    localStorage.removeItem('cartItems');
    setUser(null);
    setCartItems([]);
    window.location.href = '/login';
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        products,
        fetchProducts,
        cartItems,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        orders,
        fetchOrders,
        logout,
        showToast,
      }}
    >
      <ToastNotification toast={toast} onClose={() => setToast(null)} />
      {children}
    </AppContext.Provider>
  );
};
