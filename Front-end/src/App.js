import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminPanel from './pages/AdminPanel';

// Auth context — available everywhere
export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// Protected route wrapper
function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;
  return children;
}

export default function App() {
  // Cart — load from localStorage on first render
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });

  const [savedItems, setSavedItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('saved')) || []; }
    catch { return []; }
  });

  // Auth — load from localStorage
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) || null; }
    catch { return null; }
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('saved', JSON.stringify(savedItems));
  }, [savedItems]);

  // Auth helpers
  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', tokenData);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      <Router>
        <Routes>
          <Route path="/"          element={<HomePage cartItems={cartItems} />} />
          <Route path="/products"  element={<ProductListingPage cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/product/:id" element={<ProductDetailPage cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/cart"      element={<CartPage cartItems={cartItems} setCartItems={setCartItems} savedItems={savedItems} setSavedItems={setSavedItems} />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/register"  element={<RegisterPage />} />
          <Route path="/admin"     element={
            <ProtectedRoute adminOnly>
              <AdminPanel />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}