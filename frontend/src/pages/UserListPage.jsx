import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchUsers,
  createUser,
  deleteUser,
  clearError,
} from '../redux/slices/userSlice';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';
import Layout from '../components/Layout';

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validatePassword = (password) => {
  return password.length >= 6;
};

const validateName = (name) => {
  return name.trim().length >= 2;
};

const CreateUserModal = ({ isOpen, onClose, onSubmit, isLoading, error }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    status: 'active',
  });
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors({ ...validationErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!validateName(formData.name)) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!validatePassword(formData.password)) {
      errors.password = 'Password must be at least 6 characters';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({ name: '', email: '', password: '', role: 'user', status: 'active' });
      setValidationErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg md:rounded-2xl shadow-lg p-6 md:p-8 w-full max-w-md max-h-screen md:max-h-96 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Create New User</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-xs md:text-sm font-semibold">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            />
            {validationErrors.name && (
              <p className="text-red-600 text-xs md:text-sm font-semibold mt-1">❌ {validationErrors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            />
            {validationErrors.email && (
              <p className="text-red-600 text-xs md:text-sm font-semibold mt-1">❌ {validationErrors.email}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            />
            {validationErrors.password && (
              <p className="text-red-600 text-xs md:text-sm font-semibold mt-1">❌ {validationErrors.password}</p>
            )}
          </div>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
          >
            <option value="user">👤 User</option>
            <option value="manager">📊 Manager</option>
            <option value="admin">🔐 Admin</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
          >
            <option value="active">✓ Active</option>
            <option value="inactive">✕ Inactive</option>
          </select>

          <div className="flex gap-2 md:gap-3 pt-4 md:pt-6">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 transition font-semibold text-xs md:text-sm"
            >
              {isLoading ? '⏳ Creating...' : '✓ Create User'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-900 px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-gray-300 transition font-semibold text-xs md:text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function UserListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, userId: null });
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const { users, pagination, isLoading, error } = useSelector(
    (state) => state.users
  );

  useEffect(() => {
    dispatch(
      fetchUsers({
        search,
        role: roleFilter,
        status: statusFilter,
      })
    );
  }, [search, roleFilter, statusFilter, dispatch]);

  const handleCreateUser = (data) => {
    dispatch(createUser(data)).then((action) => {
      if (action.type === createUser.fulfilled.type) {
        setIsCreateModalOpen(false);
        dispatch(clearError());
        toast.success('User created successfully');
        dispatch(fetchUsers({ search, role: roleFilter, status: statusFilter }));
      } else if (action.payload) {
        toast.error(action.payload);
      }
    });
  };

  const handleDeleteConfirm = (userId) => {
    setDeleteConfirm({ isOpen: true, userId });
  };

  const handleDeleteUser = () => {
    dispatch(deleteUser(deleteConfirm.userId)).then((action) => {
      if (action.type === deleteUser.fulfilled.type) {
        toast.success('User deactivated successfully');
        setDeleteConfirm({ isOpen: false, userId: null });
        dispatch(fetchUsers({ search, role: roleFilter, status: statusFilter }));
      } else if (action.payload) {
        toast.error(action.payload);
      }
    });
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 md:gap-6 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">👥 User Management</h1>
              <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">Create, edit, and manage user accounts</p>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl hover:from-green-600 hover:to-emerald-700 transition font-bold text-sm md:text-base whitespace-nowrap shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              ✚ Create User
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg md:rounded-2xl shadow-lg p-4 md:p-6 mb-6 md:mb-8 -mx-4 md:mx-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              <input
                type="text"
                placeholder="🔍 Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
              />

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
              >
                <option value="">All Roles</option>
                <option value="user">User</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
              >
                <option value="">All Status</option>
                <option value="active">✓ Active</option>
                <option value="inactive">✕ Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg md:rounded-2xl shadow-lg overflow-hidden -mx-4 md:-mx-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max md:min-w-0">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden md:table-cell">
                    Email
                  </th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users?.map((user) => (
                  <tr key={user._id} className="hover:bg-blue-50 transition">
                    <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-900 font-medium">{user.name}</td>
                    <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600 hidden md:table-cell break-all">{user.email}</td>
                    <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm">
                      <span className="inline-block px-2 md:px-3 py-1 md:py-2 text-xs font-bold rounded-full bg-blue-100 text-blue-800 capitalize">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm">
                      <span
                        className={`inline-block px-2 md:px-3 py-1 md:py-2 text-xs font-bold rounded-full ${
                          user.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm space-x-1 md:space-x-2">
                      <button
                        onClick={() => navigate(`/admin/users/${user._id}`)}
                        className="text-blue-600 hover:text-blue-900 hover:bg-blue-50 px-2 md:px-3 py-1 md:py-2 rounded font-semibold inline-block transition"
                      >
                        👁️ View
                      </button>
                      <button
                        onClick={() => handleDeleteConfirm(user._id)}
                        className="text-red-600 hover:text-red-900 hover:bg-red-50 px-2 md:px-3 py-1 md:py-2 rounded font-semibold inline-block transition"
                      >
                        ✕ Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users?.length === 0 && (
              <div className="text-center py-8 text-gray-600">
                No users found
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6 md:mt-8 flex justify-between items-center text-xs md:text-sm text-gray-600 max-w-7xl mx-auto px-4 md:px-0">
          <div>
            Page {pagination?.page} of {pagination?.pages} (Total: {pagination?.total})
          </div>
        </div>
      </div>

      {/* Modals & Dialogs */}
      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateUser}
        isLoading={isLoading}
        error={error}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Deactivate User"
        message="Are you sure you want to deactivate this user? This action cannot be undone."
        confirmText="Deactivate"
        isDangerous
        isLoading={isLoading}
        onConfirm={handleDeleteUser}
        onCancel={() => setDeleteConfirm({ isOpen: false, userId: null })}
      />
    </Layout>
  );
}
