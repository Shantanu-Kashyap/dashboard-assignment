import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../redux/slices/userSlice';
import Layout from '../components/Layout';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);

  useEffect(() => {
    if (user?.role === 'admin' || user?.role === 'manager') {
      dispatch(fetchUsers({ limit: 5 }));
    }
  }, [dispatch, user?.role]);

  const recentUsers = users?.slice(0, 5) || [];
  const activeCount = users?.filter((u) => u.status === 'active').length || 0;

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
              Welcome, {user?.name}! 👋
            </h1>
            <p className="text-base md:text-lg text-gray-600">
              {user?.role === 'admin' && '🔓 Full system access - Manage everything'}
              {user?.role === 'manager' && '📊 User management access - Monitor and manage users'}
              {user?.role === 'user' && '👤 User account - Manage your profile'}
            </p>
          </div>

        {/* Stats Cards - Admin/Manager Only */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
            {/* Total Users Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-blue-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-blue-600 font-semibold text-xs md:text-sm mb-1">Total Users</p>
                  <p className="text-2xl md:text-4xl font-bold text-blue-900">{users?.length || 0}</p>
                </div>
                <div className="bg-blue-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">👥</span>
                </div>
              </div>
              <p className="text-blue-600 text-xs mt-3 md:mt-4">All registered users in system</p>
            </div>

            {/* Active Users Card */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-green-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-green-600 font-semibold text-xs md:text-sm mb-1">Active Users</p>
                  <p className="text-2xl md:text-4xl font-bold text-green-900">{activeCount}</p>
                </div>
                <div className="bg-green-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">✓</span>
                </div>
              </div>
              <p className="text-green-600 text-xs mt-3 md:mt-4">{Math.round((activeCount / (users?.length || 1)) * 100)}% of total users</p>
            </div>

            {/* Your Role Card */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-purple-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-purple-600 font-semibold text-xs md:text-sm mb-1">Your Role</p>
                  <p className="text-2xl md:text-3xl font-bold text-purple-900 capitalize">{user?.role}</p>
                </div>
                <div className="bg-purple-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">👑</span>
                </div>
              </div>
              <p className="text-purple-600 text-xs mt-3 md:mt-4">Full permissions granted</p>
            </div>
          </div>
        )}

        {/* Quick Actions - Admin/Manager */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
            <button
              onClick={() => navigate('/admin/users')}
              className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 text-left hover:shadow-xl transition border-l-4 border-blue-500"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-gray-600 font-semibold text-xs md:text-sm mb-1">Manage Users</p>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">View & Edit</p>
                </div>
                <span className="text-2xl md:text-3xl flex-shrink-0">👤</span>
              </div>
              <p className="text-gray-500 text-xs mt-2 md:mt-3">Manage all user accounts</p>
            </button>

            <button
              onClick={() => navigate('/profile')}
              className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 text-left hover:shadow-xl transition border-l-4 border-green-500"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-gray-600 font-semibold text-xs md:text-sm mb-1">My Profile</p>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">Update Info</p>
                </div>
                <span className="text-2xl md:text-3xl flex-shrink-0">⚙️</span>
              </div>
              <p className="text-gray-500 text-xs mt-2 md:mt-3">View and edit your profile</p>
            </button>
          </div>
        )}

        {/* Recent Users Table - Admin/Manager */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg overflow-hidden mb-8 -mx-4 md:-mx-0 md:mx-auto">
            <div className="p-4 md:p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex justify-between items-center gap-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">📋 Recent Users</h2>
                <button
                  onClick={() => navigate('/admin/users')}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-xs md:text-sm whitespace-nowrap"
                >
                  View All →
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-max md:min-w-0">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden md:table-cell">Email</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Role</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-blue-50 transition">
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <div className="flex items-center gap-2 md:gap-3 min-w-0">
                          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-base flex-shrink-0">
                            {u.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900 text-sm md:text-base truncate">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600 hidden md:table-cell">{u.email}</td>
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 capitalize">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-semibold ${
                          u.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {u.status === 'active' ? '🟢 Active' : '🔴 Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Regular User Dashboard */}
        {user?.role === 'user' && (
          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {/* Welcome Card */}
            <div className="bg-gradient-to-br from-blue-500 via-blue-400 to-indigo-600 rounded-xl md:rounded-2xl shadow-2xl p-6 md:p-8 lg:p-12 text-white">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
                Welcome to User Management! 🎉
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-blue-100 mb-6 md:mb-8 leading-relaxed max-w-2xl">
                You can manage your profile, change your password, and update your avatar. Navigate using the menu on the left side.
              </p>
              <button
                onClick={() => navigate('/profile')}
                className="bg-white text-blue-600 font-bold py-2 md:py-3 px-6 md:px-8 rounded-lg md:rounded-xl hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:scale-105 text-sm md:text-base"
              >
                Go to My Profile →
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-6 md:p-8 border-l-4 border-blue-500 hover:shadow-xl transition">
                <div className="text-3xl md:text-4xl mb-3 md:mb-4">👤</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">View Profile</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">See your account information and profile details</p>
                <button
                  onClick={() => navigate('/profile')}
                  className="w-full bg-blue-600 text-white py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-blue-700 transition font-semibold text-sm md:text-base"
                >
                  View Profile
                </button>
              </div>

              {/* Password Card */}
              <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-6 md:p-8 border-l-4 border-green-500 hover:shadow-xl transition">
                <div className="text-3xl md:text-4xl mb-3 md:mb-4">🔐</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Security</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">Change your password and keep your account secure</p>
                <button
                  onClick={() => navigate('/profile')}
                  className="w-full bg-green-600 text-white py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-green-700 transition font-semibold text-sm md:text-base"
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </Layout>
  );
}
