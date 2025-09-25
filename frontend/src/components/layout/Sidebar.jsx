import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  FileText, 
  Users, 
  Settings,
  HelpCircle,
  PlusCircle
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const userNavItems = [
    { to: '/user/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/user/products', label: 'Browse Products', icon: Package },
    { to: '/user/cart', label: 'Shopping Cart', icon: ShoppingCart },
    { to: '/user/orders', label: 'My Orders', icon: FileText },
    { to: '/user/requests', label: 'Request Items', icon: HelpCircle },
  ];

  const vendorNavItems = [
    { to: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/vendor/products', label: 'My Products', icon: Package },
    { to: '/vendor/add-product', label: 'Add Product', icon: PlusCircle },
    { to: '/vendor/orders', label: 'Orders', icon: FileText },
  ];

  const adminNavItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/users', label: 'Manage Users', icon: Users },
    { to: '/admin/vendors', label: 'Manage Vendors', icon: Users },
    { to: '/admin/products', label: 'Manage Products', icon: Package },
    { to: '/admin/orders', label: 'Monitor Orders', icon: FileText },
    { to: '/admin/requests', label: 'Manage Requests', icon: HelpCircle },
  ];

  const getNavItems = () => {
    if (user?.role === 'admin') return adminNavItems;
    if (user?.role === 'vendor') return vendorNavItems;
    return userNavItems;
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-white shadow-sm min-h-screen">
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
