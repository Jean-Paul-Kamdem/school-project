// src/components/dashboard/UniversityDashboard.jsx - WITH DATABASE DATA
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Building2, BookOpen, Award, Users, TrendingUp } from 'lucide-react';
import axios from 'axios';

const UniversityDashboard = () => {
  const { user } = useAuth();
  const [universityData, setUniversityData] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUniversityData();
  }, [user]);

  const fetchUniversityData = async () => {
    try {
      setLoading(true);
      
      // In real scenario, match by university email or name
      // For now, fetch first university as example
      const schoolRes = await axios.get('http://localhost/camedu-api/api/schools/list.php');
      
      if (schoolRes.data.success && schoolRes.data.data.length > 0) {
        const university = schoolRes.data.data[0]; // First university
        setUniversityData(university);
        
        // Fetch details
        const detailRes = await axios.get(
          `http://localhost/camedu-api/api/schools/detail.php?id=${university.id}`
        );
        
        if (detailRes.data.success) {
          setDepartments(detailRes.data.data.departments || []);
          setFacilities(detailRes.data.data.facilities || []);
        }
      }
    } catch (error) {
      console.error('Error fetching university data:', error);
    } finally {
      setLoading(false);
    }
  };

  const [showPrograms, setShowPrograms] = useState(false);
  const [showUniversity, setShowUniversity] = useState(false);
  const [showFacilities, setShowFacilities] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading university data...</p>
        </div>
      </div>
    );
  }

  if (!universityData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No university data found</p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Students', value: universityData.total_students || 'N/A', icon: <Users className="w-6 h-6" />, color: 'bg-blue-500' },
    { label: 'Departments', value: departments.length, icon: <BookOpen className="w-6 h-6" />, color: 'bg-green-500' },
    { label: 'Facilities', value: facilities.length, icon: <Award className="w-6 h-6" />, color: 'bg-purple-500' },
    { label: 'Applications', value: '234', icon: <TrendingUp className="w-6 h-6" />, color: 'bg-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {universityData.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            University Management Dashboard
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => setShowPrograms(!showPrograms)}
            className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <BookOpen className="w-12 h-12 mb-3" />
            <h3 className="text-2xl font-bold mb-2">View Programs</h3>
            <p className="text-green-50">See all departments and programs offered</p>
          </button>

          <button
            onClick={() => setShowUniversity(!showUniversity)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <Building2 className="w-12 h-12 mb-3" />
            <h3 className="text-2xl font-bold mb-2">University Details</h3>
            <p className="text-blue-50">View complete university information</p>
          </button>

          <button
            onClick={() => setShowFacilities(!showFacilities)}
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <Award className="w-12 h-12 mb-3" />
            <h3 className="text-2xl font-bold mb-2">View Facilities</h3>
            <p className="text-purple-50">See all campus facilities and amenities</p>
          </button>
        </div>

        {/* Programs Section */}
        {showPrograms && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Departments & Programs
            </h2>
            {departments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {departments.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h3 className="font-bold text-gray-800 dark:text-white mb-2">{dept.name}</h3>
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>{dept.total_programs} Programs</span>
                      <span>{dept.total_students} Students</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No programs found</p>
            )}
          </div>
        )}

        {/* University Details */}
        {showUniversity && universityData && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              University Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Type</h3>
                <p className="text-gray-600 dark:text-gray-400 capitalize">{universityData.type}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Region</h3>
                <p className="text-gray-600 dark:text-gray-400">{universityData.region}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">City</h3>
                <p className="text-gray-600 dark:text-gray-400">{universityData.city}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Departments</h3>
                <p className="text-gray-600 dark:text-gray-400">{universityData.departments_count || departments.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* Facilities */}
        {showFacilities && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Campus Facilities
            </h2>
            {facilities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-2xl mr-3">✓</span>
                    <span className="text-gray-800 dark:text-white">{facility}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No facilities information available</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UniversityDashboard;