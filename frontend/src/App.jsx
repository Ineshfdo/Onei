import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './Pages/User/HomePage'
import CategoryPage from './Pages/User/CategoryPage'
import ProductDetails from './Pages/User/ProductDetails'
import Login from './Pages/Auth/Login'
import Signup from './Pages/Auth/Signup'
import CartPage from './Pages/User/CartPage'
import Checkout from './Pages/User/Checkout'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import AdminProducts from './Pages/Admin/AdminProducts'
import AdminAddProduct from './Pages/Admin/AdminAddProduct'
import AdminEditProduct from './Pages/Admin/AdminEditProduct'
import AdminOrders from './Pages/Admin/AdminOrders'
import AdminCustomers from './Pages/Admin/AdminCustomers'
import AdminUsers from './Pages/Admin/AdminUsers'
import RateLimited from './Pages/RateLimited'
import toast, { Toaster, useToasterStore } from 'react-hot-toast'

// Helper component for Guest-only routes
const GuestRoute = ({ children }) => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return children;
  
  try {
    const user = JSON.parse(userStr);
    return user.role === 'admin' ? <Navigate to="/admin/dashboard" replace /> : <Navigate to="/" replace />;
  } catch (e) {
    return <Navigate to="/" replace />;
  }
};

// Helper component for Admin routes
const AdminRoute = ({ children }) => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return <Navigate to="/login" replace />;
  try {
    const user = JSON.parse(userStr);
    return user.role === 'admin' ? children : <Navigate to="/" replace />;
  } catch (e) {
    return <Navigate to="/login" replace />;
  }
};

function App() {
  const { toasts } = useToasterStore();

  useEffect(() => {
    toasts
      .filter((t) => t.visible)
      .filter((_, i) => i >= 1)
      .forEach((t) => toast.dismiss(t.id));
  }, [toasts]);

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>

        {/* User Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/too-many-requests" element={<RateLimited />} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
        <Route path="/admin/products/add" element={<AdminRoute><AdminAddProduct /></AdminRoute>} />
        <Route path="/admin/products/edit/:id" element={<AdminRoute><AdminEditProduct />
        </AdminRoute>} />
        <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
        <Route path="/admin/customers" element={<AdminRoute><AdminCustomers /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
        <Route path="*" element={<div className="flex flex-col h-screen items-center justify-center text-gray-400 gap-4">
          <span className="text-8xl font-black">404</span>
          <span className="text-xl font-medium uppercase tracking-widest">Page Not Found</span>
          <button onClick={() => window.location.href = '/'} className="mt-6 px-10 py-4 bg-black text-white rounded-full font-bold">Return Home</button>
        </div>} />
        </Routes>

    </>
  )
}

export default App
