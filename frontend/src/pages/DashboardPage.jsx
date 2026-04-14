import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../redux/slices/userSlice';
import Layout from '../components/Layout';

export default function DashboardPage() {
  const dispatch = useDispatch();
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
      <div className="p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome, {user?.name}!
        </h1>
        <p className="text-gray-600 mb-8">
          {user?.role === 'admin' && 'Full system access'}
          {user?.role === 'manager' && 'User management access'}
          {user?.role === 'user' && 'View your profile and manage your account'}
        </p>

        {/* Stats Cards */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-gray-600 text-sm font-medium">Total Users</div>
              <div className="text-3xl font-bold text-gray-900 mt-2">
                {users?.length || 0}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-gray-600 text-sm font-medium">Active Users</div>
              <div className="text-3xl font-bold text-green-600 mt-2">
                {activeCount}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-gray-600 text-sm font-medium">Your Role</div>
              <div className="text-3xl font-bold text-blue-600 mt-2 capitalize">
                {user?.role}
              </div>
            </div>
          </div>
        )}

        {/* Recent Users */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{u.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 capitalize">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                            u.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {user?.role === 'user' && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Welcome to User Management System
            </h2>
            <p className="text-gray-600 mb-6">
              You can manage your profile and account settings from the menu.
            </p>
            <a
              href="/profile"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              View My Profile
            </a>
          </div>
        )}
      </div>
    </Layout>
  );
}
