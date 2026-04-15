import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Sidebar({ onClose }) {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      roles: ['user', 'manager', 'admin'],
    },
    {
      label: 'Admin Dashboard',
      path: '/admin/dashboard',
      roles: ['admin', 'manager'],
    },
    {
      label: 'User Management',
      path: '/admin/users',
      roles: ['admin', 'manager'],
    },
    {
      label: 'My Profile',
      path: '/profile',
      roles: ['user', 'manager', 'admin'],
    },
  ];

  const visibleItems = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen sticky top-0 flex flex-col">
      {/* Close button for mobile */}
      <div className="p-4 md:hidden flex justify-between items-center border-b border-gray-800">
        <span className="font-bold text-lg">Menu</span>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white text-2xl"
        >
          ✕
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2 flex-1">
        {visibleItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`block px-4 py-3 rounded-lg transition text-base md:text-sm ${
              isActive(item.path)
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User info in sidebar footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-sm text-gray-400">Logged in as</div>
        <div className="text-white font-semibold mt-1 truncate">{user?.name}</div>
        <div className="text-xs text-blue-400 capitalize mt-1">{user?.role}</div>
      </div>
    </aside>
  );
}
