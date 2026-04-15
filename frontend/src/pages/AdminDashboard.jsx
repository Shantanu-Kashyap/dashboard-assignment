import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../redux/slices/userSlice';
import Layout from '../components/Layout';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { users, pagination, isLoading } = useSelector((state) => state.users);

  // Only allow admin/manager access
  useEffect(() => {
    if (user && !['admin', 'manager'].includes(user.role)) {
      navigate('/dashboard');
      return;
    }
    dispatch(fetchUsers({ limit: 5 }));
  }, [user, dispatch, navigate]);

  const totalUsers = pagination?.total || 0;
  const activeUsers = users?.filter(u => u.status === 'active').length || 0;
  const adminCount = users?.filter(u => u.role === 'admin').length || 0;
  const managerCount = users?.filter(u => u.role === 'manager').length || 0;

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">🔐 Admin Dashboard</h1>
            <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1 md:mt-2">Welcome, {user?.name}! Here's your system overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {/* Total Users Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-blue-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-blue-600 font-semibold text-xs md:text-sm mb-1">Total Users</p>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-900">{totalUsers}</p>
                </div>
                <div className="bg-blue-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">👥</span>
                </div>
              </div>
              <p className="text-blue-600 text-xs mt-2 md:mt-3">All registered users</p>
            </div>

            {/* Active Users Card */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-green-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-green-600 font-semibold text-xs md:text-sm mb-1">Active Users</p>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-900">{activeUsers}</p>
                </div>
                <div className="bg-green-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">✓</span>
                </div>
              </div>
              <p className="text-green-600 text-xs mt-2 md:mt-3">{((activeUsers/totalUsers)*100).toFixed(0)}% active</p>
            </div>

            {/* Admin Count Card */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-purple-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-purple-600 font-semibold text-xs md:text-sm mb-1">Administrators</p>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-900">{adminCount}</p>
                </div>
                <div className="bg-purple-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">👑</span>
                </div>
              </div>
              <p className="text-purple-600 text-xs mt-2 md:mt-3">Admin role users</p>
            </div>

            {/* Manager Count Card */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 border border-orange-200 hover:shadow-xl transition">
              <div className="flex justify-between items-start gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-orange-600 font-semibold text-xs md:text-sm mb-1">Managers</p>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-orange-900">{managerCount}</p>
                </div>
                <div className="bg-orange-200 rounded-lg md:rounded-xl p-2 md:p-3 flex-shrink-0">
                  <span className="text-xl md:text-2xl">📋</span>
                </div>
              </div>
              <p className="text-orange-600 text-xs mt-2 md:mt-3">Manager role users</p>
            </div>
          </div>

          {/* Recent Users Table */}
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg overflow-hidden border border-gray-200 -mx-4 md:-mx-0">
            <div className="p-4 md:p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">📋 Recent Users</h2>
              <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">Latest registered users in the system</p>
            </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-max md:min-w-0">
              <thead className="bg-gradient-to-r from-gray-50 to-blue-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden md:table-cell">Email</th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Role</th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden lg:table-cell">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {isLoading ? (
                  <tr>
                    <td colSpan="5" className="px-3 md:px-6 py-6 md:py-8 text-center text-gray-500 text-sm">
                      ⏳ Loading...
                    </td>
                  </tr>
                ) : users && users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user._id} className="hover:bg-blue-50 transition">
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <div className="flex items-center gap-2 md:gap-3 min-w-0">
                          <div className="h-8 md:h-10 w-8 md:w-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm flex-shrink-0">
                            {user.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900 text-xs md:text-sm truncate">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600 hidden md:table-cell break-all">{user.email}</td>
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-bold ${
                          user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                          user.role === 'manager' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-bold ${
                          user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-600 hidden lg:table-cell">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Showing {users?.length || 0} of {totalUsers} users
            </p>
            <button
              onClick={() => navigate('/admin/users')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              View All Users →
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate('/admin/users')}
            className="bg-white border-2 border-blue-600 hover:bg-blue-50 rounded-xl p-6 text-center transition"
          >
            <span className="text-4xl mb-3 block">📊</span>
            <h3 className="font-bold text-gray-900 mb-1">Manage Users</h3>
            <p className="text-sm text-gray-600">View, create, and edit users</p>
          </button>

          <button
            onClick={() => navigate('/profile')}
            className="bg-white border-2 border-green-600 hover:bg-green-50 rounded-xl p-6 text-center transition"
          >
            <span className="text-4xl mb-3 block">👤</span>
            <h3 className="font-bold text-gray-900 mb-1">My Profile</h3>
            <p className="text-sm text-gray-600">Update your account info</p>
          </button>

          <button
            className="bg-white border-2 border-purple-600 hover:bg-purple-50 rounded-xl p-6 text-center transition cursor-not-allowed opacity-50"
          >
            <span className="text-4xl mb-3 block">📈</span>
            <h3 className="font-bold text-gray-900 mb-1">Analytics</h3>
            <p className="text-sm text-gray-600">Coming soon...</p>
          </button>
        </div>
      </div>
    </div>
    </Layout>
  );
}
