import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Sidebar() {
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
    <aside className="w-64 bg-gray-900 text-white h-screen sticky top-0">
      <nav className="p-4 space-y-2">
        {visibleItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-2 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
