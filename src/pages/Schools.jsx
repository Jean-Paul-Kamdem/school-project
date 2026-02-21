// src/pages/Schools.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Filter, MapPin, DollarSign, Calendar, Building2 } from 'lucide-react';

const Schools = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Mock data - Replace with API call
  const schools = [
    {
      id: 1,
      name: "University of Yaoundé I",
      type: "public",
      region: "Centre",
      location: { lat: 3.8480, lng: 11.5021 },
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400",
      tuition: "50,000 - 100,000 FCFA",
      deadline: "September 30, 2025",
      departments: ["Medicine", "Engineering", "Law", "Sciences"],
      facilities: ["Library", "Lab", "Sports Complex", "Hostel"]
    },
    {
      id: 2,
      name: "Catholic University of Central Africa (UCAC)",
      type: "private",
      region: "Centre",
      location: { lat: 3.8667, lng: 11.5167 },
      image: "https://localhost:5173/assets/schools/ucac-2.jpeg",
      tuition: "500,000 - 1,200,000 FCFA",
      deadline: "October 15, 2025",
      departments: ["Business", "Theology", "Social Sciences", "IT"],
      facilities: ["Modern Library", "Computer Labs", "Cafeteria", "Chapel"]
    },
    {
      id: 3,
      name: "University of Buea",
      type: "public",
      region: "Southwest",
      location: { lat: 4.1561, lng: 9.2667 },
      image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=400",
      tuition: "60,000 - 120,000 FCFA",
      deadline: "September 25, 2025",
      departments: ["Agriculture", "Education", "Health Sciences", "Arts"],
      facilities: ["Research Center", "Sports Facilities", "Medical Center"]
    },
    {
      id: 4,
      name: "University of Douala",
      type: "public",
      region: "Littoral",
      location: { lat: 4.0511, lng: 9.7679 },
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400",
      tuition: "55,000 - 110,000 FCFA",
      deadline: "October 5, 2025",
      departments: ["Economics", "Engineering", "Letters", "Sciences"],
      facilities: ["Central Library", "Innovation Hub", "Student Center"]
    },
    {
      id: 5,
      name: "University of Bamenda",
      type: "public",
      region: "Northwest",
      location: { lat: 5.9597, lng: 10.1453 },
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400",
      tuition: "50,000 - 100,000 FCFA",
      deadline: "September 20, 2025",
      departments: ["Agriculture", "Business", "ICT", "Health"],
      facilities: ["Farm", "ICT Center", "Medical Clinic", "Library"]
    },
    {
      id: 6,
      name: "ICT University",
      type: "private",
      region: "Centre",
      location: { lat: 3.8688, lng: 11.5181 },
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
      tuition: "600,000 - 1,500,000 FCFA",
      deadline: "October 10, 2025",
      departments: ["Computer Science", "Software Engineering", "Data Science", "Networks"],
      facilities: ["Tech Labs", "Innovation Center", "Co-working Space"]
    }
  ];

  const regions = ["all", "Adamawa", "Centre", "East", "Far North", "Littoral", "North", "Northwest", "South", "Southwest", "West"];

  const filteredSchools = schools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         school.departments.some(dept => dept.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || school.type === selectedType;
    const matchesRegion = selectedRegion === 'all' || school.region === selectedRegion;
    return matchesSearch && matchesType && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Explore Universities in Cameroon
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Find the perfect institution for your future
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('schools.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Type Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="public">{t('schools.public')}</option>
                <option value="private">{t('schools.private')}</option>
              </select>
            </div>

            {/* Region Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              >
                {regions.map(region => (
                  <option key={region} value={region}>
                    {region === 'all' ? 'All Regions' : region}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredSchools.length} of {schools.length} universities
          </div>
        </div>

        {/* Schools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSchools.map(school => (
            <div
              key={school.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="relative h-48">
                <img
                  src={school.image}
                  alt={school.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    school.type === 'public' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-yellow-500 text-white'
                  }`}>
                    {school.type === 'public' ? t('schools.public') : t('schools.private')}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {school.name}
                </h3>

                <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{school.region} Region</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span className="text-sm">{school.tuition}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">{school.deadline}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Building2 className="w-4 h-4 mr-2" />
                    <span className="text-sm">{school.departments.length} Departments</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {school.departments.slice(0, 3).map((dept, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded"
                    >
                      {dept}
                    </span>
                  ))}
                  {school.departments.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded">
                      +{school.departments.length - 3} more
                    </span>
                  )}
                </div>

                <Link
                  to={`/schools/${school.id}`}
                  className="block w-full text-center bg-gradient-to-r from-green-600 to-yellow-600 text-white py-2 rounded-lg font-semibold hover:from-green-700 hover:to-yellow-700 transition"
                >
                  {t('schools.viewDetails')}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredSchools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No universities found matching your criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schools;