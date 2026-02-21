// src/components/dashboard/StudentDashboard.jsx - COMPLETELY FIXED
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Heart, Bell, Award, Calendar, TrendingUp, Search, MapPin, ExternalLink } from 'lucide-react';
import axios from 'axios';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savedSchools, setSavedSchools] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [savedRes, appsRes] = await Promise.all([
        axios.get(`http://localhost/camedu-api/api/students/saved-schools.php?user_id=${user.id}`),
        axios.get(`http://localhost/camedu-api/api/students/applications.php?user_id=${user.id}`)
      ]);

      setSavedSchools(savedRes.data.data || []);
      setApplications(appsRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setSavedSchools([]);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveSaved = async (schoolId) => {
    try {
      await axios.post('http://localhost/camedu-api/api/schools/save.php', {
        user_id: user.id,
        school_id: schoolId
      });
      // Refresh data
      fetchDashboardData();
    } catch (error) {
      console.error('Error removing school:', error);
    }
  };

  const stats = [
    { 
      label: 'Saved Schools', 
      value: savedSchools.length, 
      icon: <Heart className="w-6 h-6" />, 
      color: 'bg-red-500'
    },
    { 
      label: 'Applications', 
      value: applications.length, 
      icon: <BookOpen className="w-6 h-6" />, 
      color: 'bg-blue-500'
    },
    { 
      label: 'Notifications', 
      value: '7', 
      icon: <Bell className="w-6 h-6" />, 
      color: 'bg-yellow-500'
    },
    { 
      label: 'Profile Score', 
      value: '85%', 
      icon: <Award className="w-6 h-6" />, 
      color: 'bg-green-500'
    }
  ];

  const upcomingDeadlines = [
    { school: 'University of Bamenda', date: 'Sept 20, 2025', days: 7 },
    { school: 'University of Douala', date: 'Oct 5, 2025', days: 22 },
    { school: 'ICT University', date: 'Oct 10, 2025', days: 27 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Welcome back, {user?.full_name || user?.name || 'Student'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's your education journey overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-800 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Saved Schools */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Saved Schools ({savedSchools.length})
              </h2>
              <button 
                onClick={() => navigate('/schools')}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                View All Schools
              </button>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
              </div>
            ) : savedSchools.length > 0 ? (
              <div className="space-y-4">
                {savedSchools.slice(0, 5).map((school, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition"
                  >
                    <div 
                      className="flex items-center space-x-3 flex-1 cursor-pointer"
                      onClick={() => navigate(`/schools/${school.id}`)}
                    >
                      <MapPin className="w-5 h-5 text-green-600" />
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {school.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {school.region} Region • {school.type}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRemoveSaved(school.id)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  No saved schools yet
                </p>
                <button
                  onClick={() => navigate('/schools')}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Browse Schools
                </button>
              </div>
            )}
          </div>

          {/* Upcoming Deadlines & Calendar */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Academic Calendar
              </h2>
            </div>

            <div className="space-y-4 mb-6">
              {upcomingDeadlines.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                      {item.school}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {item.days}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">days left</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => window.open('https://www.schoolcalendar.cm', '_blank')}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              View Full Academic Calendar
            </button>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Your Progress
          </h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Profile Completion
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  75%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Application Progress
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {applications.length > 0 ? '60%' : '0%'}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: applications.length > 0 ? '60%' : '0%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate('/schools')}
            className="bg-gradient-to-r from-green-600 to-yellow-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <Search className="w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg">Browse Schools</h3>
            <p className="text-sm text-green-50 mt-1">Find your perfect university</p>
          </button>
          
          <button
            onClick={() => alert('Scholarship search feature coming soon!')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <Award className="w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg">Find Scholarships</h3>
            <p className="text-sm text-blue-50 mt-1">Explore funding opportunities</p>
          </button>
          
          <button
            onClick={() => window.open('https://www.schoolcalendar.cm', '_blank')}
            className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <Calendar className="w-8 h-8 mb-2" />
            <h3 className="font-semibold text-lg">View Calendar</h3>
            <p className="text-sm text-red-50 mt-1">Track important dates</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;