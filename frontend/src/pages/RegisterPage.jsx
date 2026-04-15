import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, clearError } from '../redux/slices/authSlice';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);
  const [serverError, setServerError] = useState('');
  const password = watch('password');

  // Watch for successful authentication and redirect
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    setServerError('');
    dispatch(clearError());

    const { confirmPassword, ...userData } = data;
    
    dispatch(registerUser(userData)).then((result) => {
      // If error, show it in the form
      if (result.type === 'auth/registerUser/rejected') {
        setServerError(result.payload || 'Registration failed. Please try again.');
      }
      // If success, useEffect will handle navigation
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-green-500 rounded-full mb-4">
              <span className="text-2xl font-bold text-white">UM</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Create Account
            </h1>
            <p className="text-gray-600 text-sm">
              Join us and get started today
            </p>
          </div>

          {/* Error Message */}
          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm font-medium">
              {serverError}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                {...register('name', {
                  required: 'Name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white"
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-600 text-xs font-medium mt-1.5">{errors.name.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-red-600 text-xs font-medium mt-1.5">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-red-600 text-xs font-medium mt-1.5">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) =>
                    value === password || 'Passwords do not match',
                })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-red-600 text-xs font-medium mt-1.5">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Role Selection Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Account Type 👤
              </label>
              <select
                {...register('role', {
                  required: false,
                })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50 hover:bg-white text-gray-900 font-medium"
                defaultValue="user"
              >
                <option value="user">👤 User (View Profile Only)</option>
                <option value="manager">📊 Manager (Manage Users)</option>
                <option value="admin">🔐 Admin (Full Control)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1.5">Choose your account type for testing</p>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 disabled:hover:scale-100 shadow-lg text-base mt-2"
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-gray-600 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-green-600 hover:text-green-700 font-bold transition">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Footer Text */}
        <p className="text-center text-white/80 text-xs mt-6">
          © 2024 User Management System. All rights reserved.
        </p>
      </div>
    </div>
  );
}
