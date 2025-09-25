import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Auth Components
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';

// Layout Components
import Layout from './components/layout/Layout';

// User Components
import UserDashboard from './pages/user/UserDashboard';
import BrowseProducts from './pages/user/BrowseProducts';
import ShoppingCart from './pages/user/ShoppingCart';
import UserOrders from './pages/user/UserOrders';
import RequestItems from './pages/user/RequestItems';

// Vendor Components
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorProducts from './pages/vendor/VendorProducts';
import AddProduct from './pages/vendor/AddProduct';
import VendorOrders from './pages/vendor/VendorOrders';

// Admin Components
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageVendors from './pages/admin/ManageVendors';
import ManageProducts from './pages/admin/ManageProducts';
import MonitorOrders from './pages/admin/MonitorOrders';
import ManageRequests from './pages/admin/ManageRequests';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to={`/${user?.role}/dashboard`} replace />;
  }

  return children;
};

// Role-based Route Component
const RoleRoute = ({ children, role }) => {
  const { user } = useAuth();
  
  if (user?.role !== role) {
    return <Navigate to={`/${user?.role}/dashboard`} replace />;
  }
  
  return children;
};

function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/login" 
        element={
          isAuthenticated() ? 
            <Navigate to={`/${user?.role}/dashboard`} replace /> : 
            <Login />
        } 
      />
      <Route 
        path="/signup" 
        element={
          isAuthenticated() ? 
            <Navigate to={`/${user?.role}/dashboard`} replace /> : 
            <Signup />
        } 
      />

      {/* Protected Routes */}
      <Route path="/" element={<Layout />}>
        {/* User Routes */}
        <Route 
          path="user/*" 
          element={
            <ProtectedRoute allowedRoles={['user']}>
              <RoleRoute role="user">
                <Routes>
                  <Route path="dashboard" element={<UserDashboard />} />
                  <Route path="products" element={<BrowseProducts />} />
                  <Route path="cart" element={<ShoppingCart />} />
                  <Route path="orders" element={<UserOrders />} />
                  <Route path="requests" element={<RequestItems />} />
                </Routes>
              </RoleRoute>
            </ProtectedRoute>
          } 
        />

        {/* Vendor Routes */}
        <Route 
          path="vendor/*" 
          element={
            <ProtectedRoute allowedRoles={['vendor']}>
              <RoleRoute role="vendor">
                <Routes>
                  <Route path="dashboard" element={<VendorDashboard />} />
                  <Route path="products" element={<VendorProducts />} />
                  <Route path="add-product" element={<AddProduct />} />
                  <Route path="orders" element={<VendorOrders />} />
                </Routes>
              </RoleRoute>
            </ProtectedRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="admin/*" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <RoleRoute role="admin">
                <Routes>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="users" element={<ManageUsers />} />
                  <Route path="vendors" element={<ManageVendors />} />
                  <Route path="products" element={<ManageProducts />} />
                  <Route path="orders" element={<MonitorOrders />} />
                  <Route path="requests" element={<ManageRequests />} />
                </Routes>
              </RoleRoute>
            </ProtectedRoute>
          } 
        />

        {/* Default redirect */}
        <Route 
          path="/" 
          element={
            isAuthenticated() ? 
              <Navigate to={`/${user?.role}/dashboard`} replace /> : 
              <Navigate to="/login" replace />
          } 
        />
      </Route>

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
