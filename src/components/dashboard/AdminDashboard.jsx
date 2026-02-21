// src/components/dashboard/AdminDashboard.jsx - COMPLETE MANAGEMENT SYSTEM
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Building2, Briefcase, Settings, Activity, TrendingUp, 
  UserCheck, UserX, Edit, Trash2, Eye, X, Check, AlertCircle
} from 'lucide-react';
import axios from 'axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSchools: 0,
    totalJobs: 0,
    activeUsers: 0,
    students: 0,
    jobSeekers: 0,
    universities: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allSchools, setAllSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUsers, setShowUsers] = useState(false);
  const [showSchools, setShowSchools] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingSchool, setEditingSchool] = useState(null);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [usersRes, schoolsRes, jobsRes, activitiesRes, allUsersRes, schoolsListRes] = await Promise.all([
        axios.get('http://localhost/camedu-api/api/admin/stats.php?type=users'),
        axios.get('http://localhost/camedu-api/api/admin/stats.php?type=schools'),
        axios.get('http://localhost/camedu-api/api/admin/stats.php?type=jobs'),
        axios.get('http://localhost/camedu-api/api/admin/activities.php?limit=10'),
        axios.get('http://localhost/camedu-api/api/admin/all-users.php'),
        axios.get('http://localhost/camedu-api/api/schools/list.php')
      ]);

      const users = allUsersRes.data.data || [];
      const students = users.filter(u => u.user_type === 'student').length;
      const jobSeekers = users.filter(u => u.user_type === 'jobseeker').length;
      const universities = users.filter(u => u.user_type === 'university').length;

      setStats({
        totalUsers: usersRes.data.count || 0,
        totalSchools: schoolsRes.data.count || 0,
        totalJobs: jobsRes.data.count || 0,
        activeUsers: usersRes.data.active || 0,
        students: students,
        jobSeekers: jobSeekers,
        universities: universities
      });

      setRecentActivities(activitiesRes.data.data || []);
      // Exclude admin from user list
      setAllUsers(users.filter(u => u.user_type !== 'admin'));
      setAllSchools(schoolsListRes.data.data || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      try {
        const response = await axios.post('http://localhost/camedu-api/api/admin/delete-user.php', {
          user_id: userId
        });
        
        if (response.data.success) {
          alert('User deleted successfully');
          fetchDashboardData();
        } else {
          alert('Failed to delete user: ' + response.data.message);
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser({
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      phone: user.phone,
      user_type: user.user_type,
      is_active: user.is_active
    });
  };

  const handleSaveUser = async () => {
    try {
      const response = await axios.post('http://localhost/camedu-api/api/admin/update-user.php', editingUser);
      
      if (response.data.success) {
        alert('User updated successfully');
        setEditingUser(null);
        fetchDashboardData();
      } else {
        alert('Failed to update user: ' + response.data.message);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Error updating user');
    }
  };

  const handleToggleSchoolStatus = async (schoolId, currentStatus) => {
    try {
      const response = await axios.post('http://localhost/camedu-api/api/admin/toggle-school-status.php', {
        school_id: schoolId,
        is_active: !currentStatus
      });
      
      if (response.data.success) {
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Error toggling school status:', error);
    }
  };

  const handleViewDashboard = (userType) => {
    navigate(`/dashboard/${userType}`);
  };

  const statsCards = [
    { 
      label: 'Total Users', 
      value: stats.totalUsers, 
      icon: <Users className="w-6 h-6" />, 
      color: 'bg-blue-500',
      subtext: `${stats.activeUsers} active`
    },
    { 
      label: 'Students', 
      value: stats.students, 
      icon: <Users className="w-6 h-6" />, 
      color: 'bg-green-500',
      subtext: 'Registered students',
      onClick: () => handleViewDashboard('student')
    },
    { 
      label: 'Job Seekers', 
      value: stats.jobSeekers, 
      icon: <Briefcase className="w-6 h-6" />, 
      color: 'bg-yellow-500',
      subtext: 'Active job seekers',
      onClick: () => handleViewDashboard('jobseeker')
    },
    { 
      label: 'Universities', 
      value: stats.universities, 
      icon: <Building2 className="w-6 h-6" />, 
      color: 'bg-purple-500',
      subtext: 'University accounts',
      onClick: () => handleViewDashboard('university')
    }
  ];

  const getActivityIcon = (type) => {
    switch(type) {
      case 'login': return '🔐';
      case 'register': return '👤';
      case 'contact': return '📧';
      default: return '📌';
    }
  };

  if (loading && allUsers.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              Super Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete system control and management
            </p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            <TrendingUp className="w-5 h-5 inline mr-2" />
            Refresh
          </button>
        </div>

        {/* Stats Grid with Dashboard Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <div
              key={index}
              onClick={stat.onClick}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition ${stat.onClick ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  {stat.icon}
                </div>
                {stat.onClick && <Eye className="w-5 h-5 text-gray-400" />}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                {stat.label}
              </p>
              <p className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Management Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button 
            onClick={() => setShowUsers(!showUsers)}
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            <Users className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Manage Users</h3>
            <p className="text-blue-100 text-sm">Edit, delete, and manage {allUsers.length} users</p>
          </button>

          <button 
            onClick={() => setShowSchools(!showSchools)}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            <Building2 className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Manage Schools</h3>
            <p className="text-green-100 text-sm">Control {stats.totalSchools} universities</p>
          </button>

          <button 
            onClick={() => alert('System settings panel coming soon!')}
            className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            <Settings className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">System Settings</h3>
            <p className="text-purple-100 text-sm">Configure platform settings</p>
          </button>
        </div>

        {/* Edit User Modal */}
        {editingUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-md w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Edit User</h2>
                <button onClick={() => setEditingUser(null)}>
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={editingUser.full_name}
                    onChange={(e) => setEditingUser({...editingUser, full_name: e.target.value})}
                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                  <input
                    type="text"
                    value={editingUser.phone || ''}
                    onChange={(e) => setEditingUser({...editingUser, phone: e.target.value})}
                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">User Type</label>
                  <select
                    value={editingUser.user_type}
                    onChange={(e) => setEditingUser({...editingUser, user_type: e.target.value})}
                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                  >
                    <option value="student">Student</option>
                    <option value="jobseeker">Job Seeker</option>
                    <option value="university">University</option>
                  </select>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingUser.is_active}
                    onChange={(e) => setEditingUser({...editingUser, is_active: e.target.checked ? 1 : 0})}
                    className="mr-2"
                  />
                  <label className="text-sm text-gray-700 dark:text-gray-300">Account Active</label>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleSaveUser}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditingUser(null)}
                  className="flex-1 bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Users Management Table */}
        {showUsers && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              All Users ({allUsers.length}) - Excluding Admins
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Joined</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((u, index) => (
                    <tr key={index} className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 text-gray-800 dark:text-white">{u.full_name}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{u.email}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded text-xs capitalize">
                          {u.user_type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {u.is_active ? (
                          <span className="flex items-center text-green-600 dark:text-green-400 text-sm">
                            <UserCheck className="w-4 h-4 mr-1" />
                            Active
                          </span>
                        ) : (
                          <span className="flex items-center text-red-600 dark:text-red-400 text-sm">
                            <UserX className="w-4 h-4 mr-1" />
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-sm">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleEditUser(u)}
                            className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                            title="Edit User"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id, u.full_name)}
                            className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Schools Management Table */}
        {showSchools && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              All Schools ({allSchools.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">School Name</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Region</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Departments</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allSchools.map((school, index) => (
                    <tr key={index} className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 text-gray-800 dark:text-white font-medium">{school.name}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          school.type === 'public' 
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        }`}>
                          {school.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{school.region}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{school.departments_count || 0}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleToggleSchoolStatus(school.id, school.is_active)}
                          className={`px-3 py-1 rounded text-xs font-semibold ${
                            school.is_active 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          }`}
                        >
                          {school.is_active ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Recent Activities */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Recent Activities
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Auto-refreshes every 30s
            </span>
          </div>

          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {activity.user_name || 'User'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(activity.created_at).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No recent activities
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;