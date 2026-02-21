// src/pages/Home.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap, Building2, Briefcase, MapPin, Calendar, DollarSign } from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleActionClick = (path) => {
    if (!user) {
      // Not logged in - redirect to register
      navigate('/register');
    } else {
      // Logged in - go to the page
      navigate(path);
    }
  };

  const features = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "500+ Universities",
      description: "Access comprehensive information about public and private universities across Cameroon",
      onClick: () => handleActionClick('/schools')
    },
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Multiple Departments",
      description: "Explore various academic programs and departments to find your perfect fit",
      onClick: () => handleActionClick('/schools')
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Job Opportunities",
      description: "Connect with employers and discover career opportunities after graduation",
      onClick: () => handleActionClick('/jobs')
    },
    {
      icon: <MapPin className="w-12 h-12" />,
      title: "Interactive Maps",
      description: "Locate universities with our integrated mapping system",
      onClick: () => handleActionClick('/schools')
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Important Dates",
      description: "Stay updated with registration deadlines and academic calendars",
      onClick: () => handleActionClick('/calendar')
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Fee Information",
      description: "Compare tuition fees and available scholarships",
      onClick: () => handleActionClick('/schools')
    }
  ];

  const regions = [
    "Adamawa", "Centre", "East", "Far North", "Littoral",
    "North", "Northwest", "South", "Southwest", "West"
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-50">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/schools"
                className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition"
              >
                {t('hero.cta')}
              </Link>
              <Link
                to="/register"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition"
              >
                {t('nav.register')}
              </Link>
            </div>
          </div>
        </div>
        
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-white dark:text-gray-900"/>
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
          Why Choose CamEdu Guide?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={feature.onClick}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="text-green-600 dark:text-green-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
              {!user && (
                <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-medium">
                  Click to explore →
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Regions Section */}
      <div className="bg-gray-50 dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Universities Across All Regions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {regions.map((region, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-700 p-4 rounded-lg text-center shadow hover:shadow-lg transition"
              >
                <MapPin className="w-6 h-6 mx-auto mb-2 text-green-600 dark:text-green-400" />
                <p className="font-medium text-gray-800 dark:text-white">{region}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold text-green-600 dark:text-green-400 mb-2">500+</div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Universities</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">200+</div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Programs</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-red-600 dark:text-red-400 mb-2">10</div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Regions</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">1000+</div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Job Listings</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-yellow-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8">Join thousands of students finding their path to success</p>
          <Link
            to="/register"
            className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition inline-block"
          >
            Get Started Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;