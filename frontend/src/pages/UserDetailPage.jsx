import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserById, updateUser, clearError } from '../redux/slices/userSlice';
import { useToast } from '../context/ToastContext';
import Layout from '../components/Layout';

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validateName = (name) => {
  return name.trim().length >= 2;
};

export default function UserDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [validationErrors, setValidationErrors] = useState({});

  const { selectedUser, isLoading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUserById(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role,
        status: selectedUser.status,
      });
    }
  }, [selectedUser]);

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

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    dispatch(updateUser({ id, data: formData })).then((action) => {
      if (action.type === updateUser.fulfilled.type) {
        toast.success('User updated successfully');
        setIsEditMode(false);
        dispatch(clearError());
        dispatch(fetchUserById(id));
      } else if (action.payload) {
        toast.error(action.payload || 'Failed to update user');
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="p-8 text-center">Loading...</div>
      </Layout>
    );
  }

  if (!selectedUser) {
    return (
      <Layout>
        <div className="p-8 text-center">User not found</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 md:gap-6 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">👤 User Details</h1>
              <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">View and manage user information</p>
            </div>
            <button
              onClick={() => navigate('/admin/users')}
              className="w-full sm:w-auto text-blue-600 hover:text-blue-800 font-bold text-sm md:text-base whitespace-nowrap px-4 py-2 rounded-lg hover:bg-blue-50 transition"
            >
              ← Back to Users
            </button>
          </div>

          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-6 md:p-8">
            {error && (
              <div className="bg-red-50 border-2 border-red-300 text-red-800 px-4 md:px-6 py-3 md:py-4 rounded-lg md:rounded-xl mb-6 md:mb-8 font-semibold text-sm md:text-base">
                ❌ {error}
              </div>
            )}

            <div className="mb-6 md:mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 pb-6 md:pb-8 border-b-2 border-gray-200">
              <div className="h-20 md:h-24 w-20 md:w-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl md:text-4xl font-bold flex-shrink-0">
                {selectedUser.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {selectedUser.name}
                </h2>
                <p className="text-gray-600 text-sm md:text-base breaks-all">{selectedUser.email}</p>
                <div className="mt-2 md:mt-3">
                  <span className="inline-block px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-bold rounded-full bg-blue-100 text-blue-800 capitalize">
                    {selectedUser.role} 👑
                  </span>
                </div>
              </div>
            </div>

            {!isEditMode && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-6 rounded-lg md:rounded-xl border border-blue-200">
                    <p className="text-xs md:text-sm text-gray-600 font-semibold mb-2">Role</p>
                    <p className="text-lg md:text-xl font-bold text-gray-900 capitalize flex items-center gap-2">
                      👤 {selectedUser.role}
                    </p>
                  </div>
                  <div className={`p-4 md:p-6 rounded-lg md:rounded-xl border-2 ${
                    selectedUser.status === 'active'
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <p className="text-xs md:text-sm text-gray-600 font-semibold mb-2">Status</p>
                    <p
                      className={`text-lg md:text-xl font-bold capitalize flex items-center gap-2 ${
                        selectedUser.status === 'active'
                          ? 'text-green-700'
                          : 'text-red-700'
                      }`}
                    >
                      {selectedUser.status === 'active' ? '✓' : '✕'} {selectedUser.status}
                    </p>
                  </div>
                </div>

                {/* Audit Info */}
                <div className="border-t-2 border-gray-200 pt-6 md:pt-8 mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6 flex items-center gap-2">
                    <span>📋</span> Audit Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl border border-gray-200">
                      <p className="text-xs md:text-sm text-gray-600 font-semibold mb-1">Created By</p>
                      <p className="text-sm md:text-base font-medium text-gray-900">
                        {selectedUser.createdBy?.name || 'System'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 md:mt-2">
                        {new Date(selectedUser.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 md:p-6 rounded-lg md:rounded-xl border border-gray-200">
                      <p className="text-xs md:text-sm text-gray-600 font-semibold mb-1">Last Updated By</p>
                      <p className="text-sm md:text-base font-medium text-gray-900">
                        {selectedUser.updatedBy?.name || 'System'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 md:mt-2">
                        {new Date(selectedUser.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditMode(true)}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl hover:from-blue-700 hover:to-blue-800 transition font-bold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  ✎ Edit User
                </button>
              </div>
            )}

            {isEditMode && (
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
                  />
                  {validationErrors.name && (
                    <p className="text-red-600 text-xs md:text-sm font-semibold mt-2">❌ {validationErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
                  />
                  {validationErrors.email && (
                    <p className="text-red-600 text-xs md:text-sm font-semibold mt-2">❌ {validationErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                    Role
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
                  >
                    <option value="user">👤 User</option>
                    <option value="manager">📊 Manager</option>
                    <option value="admin">🔐 Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm md:text-base"
                  >
                    <option value="active">✓ Active</option>
                    <option value="inactive">✕ Inactive</option>
                  </select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-6 md:pt-8">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 transition font-bold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isLoading ? '⏳ Saving...' : '✓ Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditMode(false)}
                  className="flex-1 bg-gray-200 text-gray-900 px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-gray-300 transition font-bold text-sm md:text-base"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
    </Layout>
  );
}
