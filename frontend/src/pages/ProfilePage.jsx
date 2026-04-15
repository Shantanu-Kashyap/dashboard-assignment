import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOwnProfile, updateProfile, clearError } from '../redux/slices/userSlice';
import { useToast } from '../context/ToastContext';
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

export default function ProfilePage() {
  const dispatch = useDispatch();
  const toast = useToast();
  const { user } = useSelector((state) => state.auth);
  const { selectedUser, isLoading, error } = useSelector((state) => state.users);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');

  useEffect(() => {
    dispatch(fetchOwnProfile());
  }, [dispatch]);

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name || '',
        email: selectedUser.email || '',
        currentPassword: '',
        newPassword: '',
      });
      setAvatarPreview(selectedUser.avatar || '');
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

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      // Validate file type
      if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
        toast.error('Only JPEG, PNG, and GIF files are allowed');
        return;
      }

      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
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

    // Optional password validation - only validate if newPassword is provided
    if (formData.newPassword && !validatePassword(formData.newPassword)) {
      errors.newPassword = 'Password must be at least 6 characters';
    }

    // If newPassword is provided, currentPassword must also be provided
    if (formData.newPassword && !formData.currentPassword) {
      errors.currentPassword = 'Current password is required to change password';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    dispatch(updateProfile(formData)).then((action) => {
      if (action.type === updateProfile.fulfilled.type) {
        toast.success('Profile updated successfully');
        dispatch(clearError());
        dispatch(fetchOwnProfile());
        setFormData({
          ...formData,
          currentPassword: '',
          newPassword: '',
        });
      } else if (action.payload) {
        toast.error(action.payload || 'Failed to update profile');
      }
    });
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
              My Profile 👤
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-gray-600">Manage your account information and settings</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Avatar Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl md:rounded-2xl shadow-xl p-6 md:p-8 text-center sticky top-8">
              <div className="mb-4 md:mb-6">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar"
                    className="h-32 md:h-40 w-32 md:w-40 mx-auto rounded-full object-cover border-4 border-blue-500 shadow-lg"
                  />
                ) : (
                  <div className="h-32 md:h-40 w-32 md:w-40 mx-auto bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl md:text-5xl font-bold border-4 border-blue-200 shadow-lg">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                {user?.name}
              </h2>
              <p className="text-gray-600 text-xs md:text-sm mb-4 md:mb-6">{user?.email}</p>
              
              <span className="inline-block px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-bold rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white capitalize mb-4 md:mb-6">
                {user?.role} 👑
              </span>

              <div className="space-y-2 md:space-y-3">
                <p className="text-xs text-gray-500">📅 Account Type: <span className="font-semibold capitalize">{user?.role}</span></p>
                <hr className="my-3 md:my-4" />
                <label className="cursor-pointer block w-full">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <span className="inline-block w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl hover:from-green-600 hover:to-emerald-700 transition font-semibold text-xs md:text-sm hover:shadow-lg transform hover:scale-105">
                    Update Avatar ⬆️
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl md:rounded-2xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 flex items-center gap-3">
                <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-2 md:p-3 rounded-lg text-lg md:text-xl">⚙️</span>
                Update Profile
              </h2>

              {error && (
                <div className="bg-red-50 border-2 border-red-300 text-red-800 px-4 md:px-6 py-3 md:py-4 rounded-lg md:rounded-xl mb-6 font-semibold text-sm md:text-base">
                  ❌ {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-7">
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white text-sm md:text-base"
                    placeholder="Enter your full name"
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
                    className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white text-sm md:text-base"
                    placeholder="Enter your email"
                  />
                  {validationErrors.email && (
                    <p className="text-red-600 text-xs md:text-sm font-semibold mt-2">❌ {validationErrors.email}</p>
                  )}
                </div>

                <div className="border-t-2 border-gray-200 pt-6 md:pt-8">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                    <span className="bg-gradient-to-r from-red-500 to-orange-600 text-white p-1.5 md:p-2 rounded text-base md:text-lg">🔐</span>
                    Change Password
                  </h3>

                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                        Current Password
                      </label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        placeholder="Leave blank to keep current password"
                        className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white text-sm md:text-base"
                      />
                      {validationErrors.currentPassword && (
                        <p className="text-red-600 text-xs md:text-sm font-semibold mt-2">
                          ❌ {validationErrors.currentPassword}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 md:mb-3">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="Leave blank to keep current password"
                        className="w-full px-3 md:px-4 py-2 md:py-3 border-2 border-gray-200 rounded-lg md:rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white text-sm md:text-base"
                      />
                      {validationErrors.newPassword && (
                        <p className="text-red-600 text-xs md:text-sm font-semibold mt-2">
                          ❌ {validationErrors.newPassword}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl transition shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100 text-sm md:text-base"
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
