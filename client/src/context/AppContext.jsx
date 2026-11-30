import React, { createContext, useState, useEffect } from 'react';
import API from '../utils/api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('userInfo');
    if (storedUser) setUser(JSON.parse(storedUser));

    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) setCartItems(JSON.parse(storedCart));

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

  // অ্যাডমিনের জন্য সব অর্ডার নিয়ে আসা (এই ফাংশনটি মিসিং ছিল)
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
      localStorage.setItem('cartItems', JSON.stringify(newItems));
      return newItems;
    });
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
      localStorage.setItem('cartItems', JSON.stringify(newItems));
      return newItems;
    });
  };

  // কার্ট থেকে রিমুভ করা
  const removeFromCart = (id) => {
    const newItems = cartItems.filter((x) => x._id !== id);
    setCartItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };


  // লগআউট ও কার্ট ক্লিয়ার করা
  const logout = () => {
    localStorage.removeItem('userInfo');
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
        orders,
        fetchOrders,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
